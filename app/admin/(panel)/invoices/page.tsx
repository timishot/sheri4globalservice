import type { Metadata } from "next";
import Link from "next/link";
import { Copy, FilePlus2, Pencil, Truck } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { listDocuments } from "@/lib/admin/db";
import type { CompanyKey, InvoiceData } from "@/lib/admin/types";
import { formatDate, formatNumber, invoiceTotal } from "@/lib/admin/format";
import CompanyBadge from "@/components/admin/CompanyBadge";
import ListFilters from "@/components/admin/ListFilters";

export const metadata: Metadata = { title: "Invoices" };

export default async function InvoicesPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; company?: string }>;
}) {
    await requireAdmin();
    const { q = "", company } = await searchParams;
    const companyFilter = company === "rotak" || company === "sheri4" ? (company as CompanyKey) : undefined;
    const invoices = await listDocuments<InvoiceData>("invoice", { q, company: companyFilter });

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold">Invoice history</h1>
                <Link href="/admin/invoices/new" className="btn btn-primary"><FilePlus2 className="h-4 w-4" /> New invoice</Link>
            </div>

            <ListFilters q={q} company={companyFilter} placeholder="Search customer, vessel, item or number" />

            {invoices.length === 0 ? (
                <div className="admin-card py-12 text-center text-slate-500">
                    {q || companyFilter ? "No invoices match your search." : "No invoices yet. Create your first one."}
                </div>
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                            <tr>
                                <th className="px-4 py-3">No.</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Bill to</th>
                                <th className="px-4 py-3">Company</th>
                                <th className="px-4 py-3 text-right">Total (₦)</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-semibold text-secondary">
                                        <Link href={`/admin/invoices/${inv.id}`}>{inv.number}</Link>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3">{formatDate(inv.data.date)}</td>
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-secondary">{inv.data.billToName || "—"}</p>
                                        <p className="text-xs text-slate-500">{inv.data.items.map((i) => i.description).filter(Boolean).join(", ")}</p>
                                    </td>
                                    <td className="px-4 py-3"><CompanyBadge company={inv.company} /></td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold">{formatNumber(invoiceTotal(inv.data.items))}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            <Link href={`/admin/invoices/${inv.id}`} className="btn-sm text-primary hover:bg-primary/10" title="Open / edit"><Pencil className="h-4 w-4" /><span className="hidden lg:inline">Open</span></Link>
                                            <Link href={`/admin/invoices/new?from=${inv.id}`} className="btn-sm text-primary hover:bg-primary/10" title="New invoice based on this one"><Copy className="h-4 w-4" /><span className="hidden lg:inline">Duplicate</span></Link>
                                            <Link href={`/admin/delivery-notes/new?invoice=${inv.id}`} className="btn-sm text-primary hover:bg-primary/10" title="Create delivery note from this invoice"><Truck className="h-4 w-4" /><span className="hidden lg:inline">Delivery note</span></Link>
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
