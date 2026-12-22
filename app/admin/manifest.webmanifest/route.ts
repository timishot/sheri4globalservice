// Web app manifest for the admin area only, so the back office can be installed
// as an app on Android without making the public website installable.
export function GET() {
    const manifest = {
        id: "/admin",
        name: "Rotak & Sheri4 Back Office",
        short_name: "Back Office",
        description: "Invoices and delivery notes for Rotak Global Logistics and Sheri4 Logistics.",
        start_url: "/admin",
        scope: "/admin",
        display: "standalone",
        orientation: "portrait",
        background_color: "#0a1f3d",
        theme_color: "#0a1f3d",
        icons: [
            { src: "/assets/icons/admin-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/assets/icons/admin-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            { src: "/assets/icons/admin-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
            { name: "New invoice", url: "/admin/invoices/new", icons: [{ src: "/assets/icons/admin-192.png", sizes: "192x192" }] },
            { name: "New delivery note", url: "/admin/delivery-notes/new", icons: [{ src: "/assets/icons/admin-192.png", sizes: "192x192" }] },
        ],
    };

    return new Response(JSON.stringify(manifest), {
        headers: {
            "Content-Type": "application/manifest+json; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}
