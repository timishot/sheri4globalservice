import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Requests to admin.<domain> are served from the /admin section, so the
// back office can live on its own subdomain as well as at /admin.
export function proxy(request: NextRequest) {
    const host = request.headers.get("host") ?? "";
    const { pathname } = request.nextUrl;

    const inAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
    if (host.startsWith("admin.") && !inAdmin) {
        const url = request.nextUrl.clone();
        url.pathname = pathname === "/" ? "/admin" : `/admin${pathname}`;
        return NextResponse.rewrite(url);
    }
    return NextResponse.next();
}

export const config = {
    // Skip Next internals and static files.
    matcher: ["/((?!_next/|assets/|favicon.ico|icon.svg|apple-icon.png|admin-sw.js|admin-offline.html).*)"],
};
