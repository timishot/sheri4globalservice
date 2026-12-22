import type { Metadata } from "next";
import Link from "next/link";
import { Copy, Pencil, Truck } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { listDocuments } from "@/lib/admin/db";
import type { CompanyKey, DeliveryData } from "@/lib/admin/types";
import { formatDate } from "@/lib/admin/format";
import CompanyBadge from "@/components/admin/CompanyBadge";
import ListFilters from "@/components/admin/ListFilters";

export const metadata: Metadata = { title: "Delivery notes" };

export default async function DeliveryNotesPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; company?: string }>;
}) {
    await requireAdmin();
    const { q = "", company } = await searchParams;
    const companyFilter = company === "rotak" || company === "sheri4" ? (company as CompanyKey) : undefined;
    const notes = await listDocuments<DeliveryData>("delivery", { q, company: companyFilter });

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold">Delivery note history</h1>
                <Link href="/admin/delivery-notes/new" className="btn btn-gold"><Truck className="h-4 w-4" /> New delivery note</Link>
            </div>

            <ListFilters q={q} company={companyFilter} placeholder="Search vessel, location, product or invoice no." />

            {notes.length === 0 ? (
                <div className="admin-card py-12 text-center text-slate-500">
                    {q || companyFilter ? "No delivery notes match your search." : "No delivery notes yet. Create one, or start from an invoice."}
                </div>
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Invoice no.</th>
                                <th className="px-4 py-3">Delivery date</th>
                                <th className="px-4 py-3">Delivered to</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Company</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {notes.map((n) => (
                                <tr key={n.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-semibold text-secondary">
                                        <Link href={`/admin/delivery-notes/${n.id}`}>{n.data.invoiceNumber || "—"}</Link>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3">{formatDate(n.data.date)}</td>
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-secondary">{n.data.deliveryToVessel || "—"}</p>
                                        <p className="text-xs text-slate-500">{n.data.deliveryToLocation}</p>
                                    </td>
                                    <td className="px-4 py-3 text-xs">
                                        {n.data.items.map((i) => [i.product, i.quantity].filter(Boolean).join(" · ")).filter(Boolean).join(", ")}
                                    </td>
                                    <td className="px-4 py-3"><CompanyBadge company={n.company} /></td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            <Link href={`/admin/delivery-notes/${n.id}`} className="btn-sm text-primary hover:bg-primary/10" title="Open / edit"><Pencil className="h-4 w-4" /><span className="hidden lg:inline">Open</span></Link>
                                            <Link href={`/admin/delivery-notes/new?from=${n.id}`} className="btn-sm text-primary hover:bg-primary/10" title="New delivery note based on this one"><Copy className="h-4 w-4" /><span className="hidden lg:inline">Duplicate</span></Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
