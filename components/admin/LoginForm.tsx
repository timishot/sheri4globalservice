"use client";

import { useActionState } from "react";
import { login } from "@/lib/admin/actions";

export default function LoginForm() {
    const [state, action, pending] = useActionState(login, undefined);

    return (
        <form action={action} className="mt-8 space-y-4">
            <div>
                <label htmlFor="username" className="mb-1 block text-sm font-medium text-secondary">Username</label>
                <input id="username" name="username" autoComplete="username" required defaultValue={state?.username} key={state?.username} className="admin-input" />
            </div>
            <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium text-secondary">Password</label>
                <input id="password" name="password" type="password" autoComplete="current-password" required className="admin-input" />
            </div>
            {state?.error && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
            <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60">
                {pending ? "Signing in…" : "Sign in"}
            </button>
        </form>
    );
}
