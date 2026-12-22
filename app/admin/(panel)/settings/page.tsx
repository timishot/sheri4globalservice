import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/session";
import { getSettings } from "@/lib/admin/db";
import SettingsForm from "@/components/admin/SettingsForm";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
    await requireAdmin();
    return <SettingsForm initial={await getSettings()} />;
}
