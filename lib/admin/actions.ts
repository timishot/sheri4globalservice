"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
    authConfigured,
    checkCredentials,
    createSession,
    deleteSession,
    requireAdmin,
} from "./session";
import {
    cleanDelivery,
    cleanInvoice,
    cleanSettings,
    clearFailedLogins,
    deleteDocument as dbDelete,
    loginBlocked,
    recordFailedLogin,
    saveDocument as dbSave,
    saveSettings as dbSaveSettings,
    storageConfigured,
} from "./db";
import type { DocType, SaveResult } from "./types";

export async function login(_prev: { error?: string; username?: string } | undefined, formData: FormData) {
    if (!authConfigured() || !storageConfigured()) return { error: "Admin login is not set up on the server yet." };

    const h = await headers();
    const key = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
    if (await loginBlocked(key)) return { error: "Too many failed attempts. Try again in 15 minutes." };

    const username = String(formData.get("username") ?? "");
    const password = String(formData.get("password") ?? "");
    if (!checkCredentials(username, password)) {
        await recordFailedLogin(key);
        return { error: "Incorrect username or password.", username };
    }
    await clearFailedLogins(key);
    await createSession();
    redirect("/admin");
}

export async function logout() {
    await deleteSession();
    redirect("/admin/login");
}

export async function saveDocument(
    type: DocType,
    id: number | null,
    number: number | null,
    data: unknown,
): Promise<SaveResult> {
    await requireAdmin();
    const clean = type === "invoice" ? cleanInvoice(data) : cleanDelivery(data);
    const result = await dbSave(type, clean, { id: id ?? undefined, number: number ?? undefined });
    if ("error" in result) return { ok: false, error: result.error };
    revalidatePath("/admin", "layout");
    return { ok: true, ...result };
}

export async function deleteDocument(type: DocType, id: number) {
    await requireAdmin();
    await dbDelete(type, id);
    revalidatePath("/admin", "layout");
    redirect(type === "invoice" ? "/admin/invoices" : "/admin/delivery-notes");
}

export async function saveSettings(data: unknown): Promise<{ ok: boolean }> {
    await requireAdmin();
    await dbSaveSettings(cleanSettings(data));
    revalidatePath("/admin", "layout");
    return { ok: true };
}
