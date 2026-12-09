"use client";

import Link from "next/link";
import { Plus, Trash2, Truck } from "lucide-react";
import type { CompanyKey, InvoiceData, InvoiceItem, Settings } from "@/lib/admin/types";
import { companyKeys, companyMeta } from "@/lib/admin/defaults";
import { formatNumber, invoiceTotal, lineTotal, safeFileName } from "@/lib/admin/format";
import EditorShell from "./EditorShell";
import InvoicePreview from "./InvoicePreview";
import { useDocumentSaver } from "./useDocumentSaver";

interface Props {
    id: number | null;
    number: number | null;
    initial: InvoiceData;
    settings: Settings;
    nextNumbers: Record<CompanyKey, number>;
    justSaved?: boolean;
}

export default function InvoiceEditor({ id, number: initialNumber, initial, settings, nextNumbers, justSaved }: Props) {
    const { data, setData, number, savedNumber, changeNumber, dirty, saving, savedAt, error, save } = useDocumentSaver<InvoiceData>("invoice", {
        id,
        number: initialNumber,
        data: initial,
    });

    const profile = settings.companies[data.company];
    const shownNumber = number ?? nextNumbers[data.company];

    const set = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => setData((d) => ({ ...d, [key]: value }));
    const setItem = (index: number, patch: Partial<InvoiceItem>) =>
        setData((d) => ({ ...d, items: d.items.map((it, i) => (i === index ? { ...it, ...patch } : it)) }));

    const switchCompany = (company: CompanyKey) => {
        const p = settings.companies[company];
        setData((d) => ({
            ...d,
            company,
            // Bring over the new company's bank details when they are set up.
            bankName: p.bankName || d.bankName,
            accountName: p.accountName || d.accountName,
            accountNumber: p.accountNumber || d.accountNumber,
        }));
    };

    const fileBase = safeFileName(`invoice-${shownNumber}-${data.billToName || companyMeta[data.company].label}`);

    const exportPdf = async () => {
        const { exportInvoicePdf } = await import("@/lib/admin/export-pdf");
        await exportInvoicePdf(data, shownNumber, profile, `${fileBase}.pdf`);
    };
    const exportWord = async () => {
        const { exportInvoiceDocx } = await import("@/lib/admin/export-docx");
        await exportInvoiceDocx(data, shownNumber, profile, `${fileBase}.docx`);
    };

    const form = (
        <>
            <section className="admin-card space-y-4">
                <h2 className="font-semibold">Company</h2>
                <div className="grid grid-cols-2 gap-2">
                    {companyKeys.map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => switchCompany(c)}
                            className={`rounded-md border-2 px-3 py-3 text-sm font-semibold transition-colors ${
                                data.company === c ? "border-primary bg-primary/5 text-primary" : "border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                        >
                            {companyMeta[c].label}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label className="admin-label" htmlFor="inv-number">Invoice number</label>
                        {id === null ? (
                            <p id="inv-number" className="admin-input bg-slate-50 text-slate-600">
                                {shownNumber} <span className="text-xs">(assigned when saved)</span>
                            </p>
                        ) : (
                            <input
                                id="inv-number"
                                type="number"
                                min={1}
                                className="admin-input"
                                value={number ?? ""}
                                onChange={(e) => changeNumber(e.target.value ? Number(e.target.value) : null)}
                            />
                        )}
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-title">Document title</label>
                        <input id="inv-title" className="admin-input" value={data.title} onChange={(e) => set("title", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-date">Date</label>
                        <input id="inv-date" type="date" className="admin-input" value={data.date} onChange={(e) => set("date", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-due">Due date</label>
                        <input id="inv-due" type="date" className="admin-input" value={data.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
                    </div>
                </div>
            </section>

            <section className="admin-card space-y-3">
                <h2 className="font-semibold">Bill to</h2>
                <div>
                    <label className="admin-label" htmlFor="inv-billname">Customer name</label>
                    <input id="inv-billname" className="admin-input" value={data.billToName} onChange={(e) => set("billToName", e.target.value)} placeholder="e.g. Marine Derivatives Limited" />
                </div>
                <div>
                    <label className="admin-label" htmlFor="inv-billaddr">Vessel / address (one item per line)</label>
                    <textarea id="inv-billaddr" rows={3} className="admin-input" value={data.billToAddress} onChange={(e) => set("billToAddress", e.target.value)} placeholder={"Oshone\nPort Harcourt, Rivers State"} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="admin-label" htmlFor="inv-cust">Customer ID</label>
                        <input id="inv-cust" className="admin-input" value={data.customerId} onChange={(e) => set("customerId", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-tin">TIN no.</label>
                        <input id="inv-tin" className="admin-input" value={data.tin} onChange={(e) => set("tin", e.target.value)} />
                    </div>
                </div>
            </section>

            <section className="admin-card space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold">Items</h2>
                    <label className="flex items-center gap-2 text-xs text-slate-500">
                        Currency
                        <input className="admin-input w-24! py-1" value={data.currencyLabel} onChange={(e) => set("currencyLabel", e.target.value.toUpperCase())} />
                    </label>
                </div>
                {data.items.map((item, i) => (
                    <div key={i} className="space-y-2 rounded-md border border-slate-200 p-3">
                        <div className="flex gap-2">
                            <input className="admin-input" aria-label={`Item ${i + 1} description`} placeholder="Description" value={item.description} onChange={(e) => setItem(i, { description: e.target.value })} />
                            <button type="button" onClick={() => setData((d) => ({ ...d, items: d.items.filter((_, j) => j !== i) }))} disabled={data.items.length === 1} className="btn-sm text-red-600 hover:bg-red-50 disabled:opacity-30" title="Remove item">
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <label className="admin-label">Quantity</label>
                                <input type="number" min={0} step="any" inputMode="decimal" aria-label={`Item ${i + 1} quantity`} className="admin-input" value={item.quantity || ""} onChange={(e) => setItem(i, { quantity: Number(e.target.value) })} />
                            </div>
                            <div>
                                <label className="admin-label">Rate</label>
                                <input type="number" min={0} step="any" inputMode="decimal" aria-label={`Item ${i + 1} rate`} className="admin-input" value={item.rate || ""} onChange={(e) => setItem(i, { rate: Number(e.target.value) })} />
                            </div>
                            <div>
                                <label className="admin-label">Amount</label>
                                <p className="admin-input bg-slate-50 font-semibold">{formatNumber(lineTotal(item))}</p>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="flex items-center justify-between">
                    <button type="button" onClick={() => setData((d) => ({ ...d, items: [...d.items, { description: "", quantity: 0, rate: 0 }] }))} className="btn-sm border border-slate-300 text-slate-700 hover:bg-slate-50">
                        <Plus className="h-4 w-4" /> Add item
                    </button>
                    <p className="text-sm">Total: <span className="text-lg font-bold text-secondary">{formatNumber(invoiceTotal(data.items))}</span></p>
                </div>
            </section>

            <section className="admin-card space-y-3">
                <h2 className="font-semibold">Payment details</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                        <label className="admin-label" htmlFor="inv-accname">Account name</label>
                        <input id="inv-accname" className="admin-input" value={data.accountName} onChange={(e) => set("accountName", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-accno">Account number</label>
                        <input id="inv-accno" inputMode="numeric" className="admin-input" value={data.accountNumber} onChange={(e) => set("accountNumber", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="inv-bank">Bank</label>
                        <input id="inv-bank" className="admin-input" value={data.bankName} onChange={(e) => set("bankName", e.target.value)} />
                    </div>
                </div>
                <div>
                    <label className="admin-label" htmlFor="inv-notes">Notes (optional)</label>
                    <textarea id="inv-notes" rows={2} className="admin-input" value={data.notes} onChange={(e) => set("notes", e.target.value)} />
                </div>
            </section>
        </>
    );

    return (
        <EditorShell
            type="invoice"
            id={id}
            title={id ? `Invoice ${savedNumber ?? shownNumber}` : "New invoice"}
            backHref="/admin/invoices"
            duplicateHref={id ? `/admin/invoices/new?from=${id}` : undefined}
            extraActions={
                id ? (
                    <Link href={`/admin/delivery-notes/new?invoice=${id}`} className="btn-sm border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" title="Create a delivery note from this invoice">
                        <Truck className="h-4 w-4" /> <span className="hidden sm:inline">Delivery note</span>
                    </Link>
                ) : null
            }
            dirty={dirty}
            saving={saving}
            saved={savedAt !== null || !!justSaved}
            error={error}
            onSave={save}
            onExportPdf={exportPdf}
            onExportWord={exportWord}
            form={form}
            preview={<InvoicePreview data={data} number={shownNumber} profile={profile} />}
        />
    );
}
