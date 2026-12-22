import type { Metadata, Viewport } from "next";
import RegisterServiceWorker from "@/components/admin/RegisterServiceWorker";

export const metadata: Metadata = {
    title: { default: "Admin", template: "%s | Admin" },
    robots: { index: false, follow: false },
    // Makes the back office installable as an app on Android (and iPhone).
    manifest: "/admin/manifest.webmanifest",
    appleWebApp: { capable: true, title: "Back Office", statusBarStyle: "black-translucent" },
    icons: { apple: "/assets/icons/admin-192.png" },
};

export const viewport: Viewport = {
    themeColor: "#0a1f3d",
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-slate-100">
            <RegisterServiceWorker />
            {children}
        </div>
    );
}
