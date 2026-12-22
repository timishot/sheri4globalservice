"use client";

import { useEffect } from "react";

/** Registers the admin service worker (offline screen for the installed app). */
export default function RegisterServiceWorker() {
    useEffect(() => {
        if (!("serviceWorker" in navigator)) return;
        navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin" }).catch((e) => {
            console.warn("Admin service worker registration failed", e);
        });
    }, []);
    return null;
}
