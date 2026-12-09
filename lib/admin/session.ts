import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Configure on the server (e.g. in .env.local or the process manager):
//   ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET (32+ random characters)

const COOKIE = "admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

export function authConfigured() {
    return Boolean(
        process.env.ADMIN_USERNAME &&
            process.env.ADMIN_PASSWORD &&
            (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32,
    );
}

const sign = (payload: string) =>
    createHmac("sha256", process.env.ADMIN_SESSION_SECRET ?? "").update(payload).digest("base64url");

function safeEqual(a: string, b: string) {
    // Compare digests so length differences don't leak through timing.
    const ha = createHmac("sha256", "cmp").update(a).digest();
    const hb = createHmac("sha256", "cmp").update(b).digest();
    return timingSafeEqual(ha, hb);
}

export function checkCredentials(username: string, password: string) {
    if (!authConfigured()) return false;
    const userOk = safeEqual(username, process.env.ADMIN_USERNAME!);
    const passOk = safeEqual(password, process.env.ADMIN_PASSWORD!);
    return userOk && passOk;
}

export async function createSession() {
    const expires = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
    const payload = Buffer.from(JSON.stringify({ exp: expires })).toString("base64url");
    (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: MAX_AGE_SECONDS,
    });
}

export async function deleteSession() {
    (await cookies()).delete(COOKIE);
}

async function isValidSession() {
    // Read the request first so pages using this are always rendered per request.
    const token = (await cookies()).get(COOKIE)?.value;
    if (!authConfigured()) return false;
    if (!token) return false;
    const [payload, signature] = token.split(".");
    if (!payload || !signature || !safeEqual(signature, sign(payload))) return false;
    try {
        const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString()) as { exp: number };
        return typeof exp === "number" && exp > Date.now() / 1000;
    } catch {
        return false;
    }
}

/** Call at the top of every admin page and server action. */
export const requireAdmin = cache(async () => {
    if (!(await isValidSession())) redirect("/admin/login");
    return true;
});

/* Simple in-memory limit on failed logins, per client address. */
const attempts = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export function loginBlocked(key: string) {
    const a = attempts.get(key);
    return !!a && a.count >= MAX_ATTEMPTS && a.until > Date.now();
}

export function recordFailedLogin(key: string) {
    const a = attempts.get(key);
    if (!a || a.until < Date.now()) attempts.set(key, { count: 1, until: Date.now() + WINDOW_MS });
    else a.count += 1;
}

export function clearFailedLogins(key: string) {
    attempts.delete(key);
}
