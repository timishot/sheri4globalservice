import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
    // Pages and actions check the session too; this just avoids flashing the shell.
    await requireAdmin();
    return (
        <>
            <AdminNav />
            <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-8">{children}</div>
        </>
    );
}
