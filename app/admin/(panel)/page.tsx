import Link from "next/link";
import { FilePlus2, FileText, Truck } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { countDocuments, getSettings, listDocuments, nextInvoiceNumber } from "@/lib/admin/db";
import type { DeliveryData, InvoiceData } from "@/lib/admin/types";
import { formatDate, formatNumber, invoiceTotal } from "@/lib/admin/format";
import CompanyBadge from "@/components/admin/CompanyBadge";

export default async function DashboardPage() {
    await requireAdmin();
    const [invoices, deliveries, settings, invoiceCount, deliveryCount, nextRotak, nextSheri4] = await Promise.all([
        listDocuments<InvoiceData>("invoice", { limit: 5 }),
        listDocuments<DeliveryData>("delivery", { limit: 5 }),
        getSettings(),
        countDocuments("invoice"),
        countDocuments("delivery"),
        nextInvoiceNumber("rotak"),
        nextInvoiceNumber("sheri4"),
    ]);
    const missingBank = (["rotak", "sheri4"] as const).filter((c) => !settings.companies[c].accountNumber);

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <div className="flex flex-wrap gap-2">
                    <Link href="/admin/invoices/new" className="btn btn-primary"><FilePlus2 className="h-4 w-4" /> New invoice</Link>
                    <Link href="/admin/delivery-notes/new" className="btn btn-gold"><Truck className="h-4 w-4" /> New delivery note</Link>
                </div>
            </div>

            {missingBank.length > 0 && (
                <p className="rounded-md bg-amber-50 p-4 text-sm text-amber-800">
                    Bank details are not filled in yet for some companies.{" "}
                    <Link href="/admin/settings" className="font-semibold underline">Add them in Settings</Link> so new invoices are pre-filled.
                </p>
            )}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="admin-card"><p className="admin-label">Invoices</p><p className="text-3xl font-bold text-primary">{invoiceCount}</p></div>
                <div className="admin-card"><p className="admin-label">Delivery notes</p><p className="text-3xl font-bold text-primary">{deliveryCount}</p></div>
                <div className="admin-card"><p className="admin-label">Next Rotak invoice</p><p className="text-3xl font-bold text-secondary">{nextRotak}</p></div>
                <div className="admin-card"><p className="admin-label">Next Sheri4 invoice</p><p className="text-3xl font-bold text-secondary">{nextSheri4}</p></div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <section className="admin-card">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 text-lg font-semibold"><FileText className="h-5 w-5 text-primary" /> Recent invoices</h2>
                        <Link href="/admin/invoices" className="text-sm font-semibold text-primary">View all</Link>
                    </div>
                    {invoices.length === 0 ? (
                        <p className="py-6 text-center text-sm text-slate-500">No invoices yet.</p>
                    ) : (
                        <ul className="divide-y divide-slate-100">
                            {invoices.map((inv) => (
                                <li key={inv.id}>
                                    <Link href={`/admin/invoices/${inv.id}`} className="flex items-center justify-between gap-3 py-3 hover:bg-slate-50">
                                        <div className="min-w-0">
                                            <p className="truncate font-medium text-secondary">#{inv.number} · {inv.data.billToName || "—"}</p>
                                            <p className="text-xs text-slate-500">{formatDate(inv.data.date)} · <CompanyBadge company={inv.company} /></p>
                                        </div>
                                        <span className="whitespace-nowrap font-semibold">₦{formatNumber(invoiceTotal(inv.data.items))}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="admin-card">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 text-lg font-semibold"><Truck className="h-5 w-5 text-primary" /> Recent delivery notes</h2>
                        <Link href="/admin/delivery-notes" className="text-sm font-semibold text-primary">View all</Link>
                    </div>
                    {deliveries.length === 0 ? (
                        <p className="py-6 text-center text-sm text-slate-500">No delivery notes yet.</p>
                    ) : (
                        <ul className="divide-y divide-slate-100">
                            {deliveries.map((d) => (
                                <li key={d.id}>
                                    <Link href={`/admin/delivery-notes/${d.id}`} className="flex items-center justify-between gap-3 py-3 hover:bg-slate-50">
                                        <div className="min-w-0">
                                            <p className="truncate font-medium text-secondary">Invoice {d.data.invoiceNumber || "—"} · {d.data.deliveryToVessel || "—"}</p>
                                            <p className="text-xs text-slate-500">{formatDate(d.data.date)} · <CompanyBadge company={d.company} /></p>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}
