import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import LoginForm from "@/components/admin/LoginForm";
import { storageConfigured } from "@/lib/admin/db";
import { authConfigured } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
    // Check the server's login settings at request time, not build time.
    await connection();
    const configured = authConfigured();
    return (
        <div className="flex min-h-screen items-center justify-center bg-secondary px-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-2xl">
                <div className="mb-8 flex items-center justify-center gap-3">
                    <Image src="/assets/images/rotak-logo.png" alt="" width={48} height={48} className="h-12 w-12" />
                    <Image src="/assets/images/sheri4-logo.png" alt="" width={48} height={48} className="h-12 w-12" />
                </div>
                <h1 className="text-center text-2xl font-bold">Admin sign in</h1>
                <p className="mt-1 text-center text-sm text-slate-500">Invoices &amp; delivery notes</p>
                {!storageConfigured() ? (
                    <p className="mt-6 rounded-md bg-amber-50 p-4 text-sm text-amber-800">
                        The online database isn&apos;t connected yet, so documents can&apos;t be saved. Connect one in Vercel, then
                        redeploy the site.
                    </p>
                ) : configured ? (
                    <LoginForm />
                ) : (
                    <p className="mt-6 rounded-md bg-amber-50 p-4 text-sm text-amber-800">
                        Admin login isn&apos;t set up yet. Set <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code> and{" "}
                        <code>ADMIN_SESSION_SECRET</code> on the server, then restart the site.
                    </p>
                )}
            </div>
        </div>
    );
}
