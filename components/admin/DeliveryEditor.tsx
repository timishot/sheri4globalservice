"use client";

import { Plus, Trash2 } from "lucide-react";
import type { CompanyKey, DeliveryData, DeliveryItem, Settings } from "@/lib/admin/types";
import { companyKeys, companyMeta } from "@/lib/admin/defaults";
import { safeFileName } from "@/lib/admin/format";
import EditorShell from "./EditorShell";
import DeliveryPreview from "./DeliveryPreview";
import SignaturePad from "./SignaturePad";
import { useDocumentSaver } from "./useDocumentSaver";

interface Props {
    id: number | null;
    initial: DeliveryData;
    settings: Settings;
    justSaved?: boolean;
}

export default function DeliveryEditor({ id, initial, settings, justSaved }: Props) {
    const { data, setData, dirty, saving, savedAt, error, save } = useDocumentSaver<DeliveryData>("delivery", {
        id,
        number: null,
        data: initial,
    });

    const profile = settings.companies[data.company];
    const set = <K extends keyof DeliveryData>(key: K, value: DeliveryData[K]) => setData((d) => ({ ...d, [key]: value }));
    const setItem = (index: number, patch: Partial<DeliveryItem>) =>
        setData((d) => ({ ...d, items: d.items.map((it, i) => (i === index ? { ...it, ...patch } : it)) }));

    const fileBase = safeFileName(`delivery-note-${data.invoiceNumber || "draft"}-${data.deliveryToVessel}`);
    const exportPdf = async () => {
        const { exportDeliveryPdf } = await import("@/lib/admin/export-pdf");
        await exportDeliveryPdf(data, profile, `${fileBase}.pdf`);
    };
    const exportWord = async () => {
        const { exportDeliveryDocx } = await import("@/lib/admin/export-docx");
        await exportDeliveryDocx(data, profile, `${fileBase}.docx`);
    };

    const form = (
        <>
            <section className="admin-card space-y-4">
                <h2 className="font-semibold">Company</h2>
                <div className="grid grid-cols-2 gap-2">
                    {companyKeys.map((c: CompanyKey) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => set("company", c)}
                            className={`rounded-md border-2 px-3 py-3 text-sm font-semibold transition-colors ${
                                data.company === c ? "border-primary bg-primary/5 text-primary" : "border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                        >
                            {companyMeta[c].label}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="admin-label" htmlFor="dn-inv">Invoice no.</label>
                        <input id="dn-inv" className="admin-input" value={data.invoiceNumber} onChange={(e) => set("invoiceNumber", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="dn-date">Delivery date</label>
                        <input id="dn-date" type="date" className="admin-input" value={data.date} onChange={(e) => set("date", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="dn-vessel">Delivery to (vessel)</label>
                        <input id="dn-vessel" className="admin-input" value={data.deliveryToVessel} onChange={(e) => set("deliveryToVessel", e.target.value)} placeholder="e.g. Oshone" />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="dn-loc">Location</label>
                        <input id="dn-loc" className="admin-input" value={data.deliveryToLocation} onChange={(e) => set("deliveryToLocation", e.target.value)} placeholder="e.g. Onne Anchorage" />
                    </div>
                </div>
            </section>

            <section className="admin-card space-y-3">
                <h2 className="font-semibold">Products delivered</h2>
                <div>
                    <label className="admin-label" htmlFor="dn-intro">Intro line</label>
                    <input id="dn-intro" className="admin-input" value={data.intro} onChange={(e) => set("intro", e.target.value)} />
                </div>
                {data.items.map((item, i) => (
                    <div key={i} className="space-y-2 rounded-md border border-slate-200 p-3">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500">Line {i + 1}</span>
                            <button type="button" onClick={() => setData((d) => ({ ...d, items: d.items.filter((_, j) => j !== i) }))} disabled={data.items.length === 1} className="btn-sm text-red-600 hover:bg-red-50 disabled:opacity-30" title="Remove line">
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="admin-label">Vessel details</label>
                                <input className="admin-input" aria-label={`Line ${i + 1} vessel details`} value={item.vessel} onChange={(e) => setItem(i, { vessel: e.target.value })} />
                            </div>
                            <div>
                                <label className="admin-label">Product</label>
                                <input className="admin-input" aria-label={`Line ${i + 1} product`} value={item.product} onChange={(e) => setItem(i, { product: e.target.value })} />
                            </div>
                            <div>
                                <label className="admin-label">Quantity</label>
                                <input className="admin-input" aria-label={`Line ${i + 1} quantity`} value={item.quantity} onChange={(e) => setItem(i, { quantity: e.target.value })} placeholder="e.g. 50,000" />
                            </div>
                            <div>
                                <label className="admin-label">Comments</label>
                                <input className="admin-input" aria-label={`Line ${i + 1} comments`} value={item.comments} onChange={(e) => setItem(i, { comments: e.target.value })} />
                            </div>
                        </div>
                    </div>
                ))}
                <button
                    type="button"
                    onClick={() =>
                        setData((d) => ({
                            ...d,
                            items: [...d.items, { vessel: d.deliveryToVessel, product: "", quantity: "", comments: "" }],
                        }))
                    }
                    className="btn-sm border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                    <Plus className="h-4 w-4" /> Add line
                </button>
            </section>

            <section className="admin-card space-y-3">
                <h2 className="font-semibold">Signatures</h2>
                <div>
                    <label className="admin-label" htmlFor="dn-sign">Instruction line</label>
                    <input id="dn-sign" className="admin-input" value={data.signInstruction} onChange={(e) => set("signInstruction", e.target.value)} />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label className="admin-label" htmlFor="dn-by">Delivered by</label>
                        <input id="dn-by" className="admin-input" value={data.deliveredByName} onChange={(e) => set("deliveredByName", e.target.value)} />
                    </div>
                    <div>
                        <label className="admin-label" htmlFor="dn-recv">Received by (optional)</label>
                        <input id="dn-recv" className="admin-input" value={data.receivedByName} onChange={(e) => set("receivedByName", e.target.value)} />
                    </div>
                </div>
                <div>
                    <p className="admin-label">Delivered-by signature</p>
                    <SignaturePad value={data.signature} onChange={(v) => set("signature", v)} />
                </div>
            </section>
        </>
    );

    return (
        <EditorShell
            type="delivery"
            id={id}
            title={id ? `Delivery note ${data.invoiceNumber ? `· invoice ${data.invoiceNumber}` : ""}` : "New delivery note"}
            backHref="/admin/delivery-notes"
            duplicateHref={id ? `/admin/delivery-notes/new?from=${id}` : undefined}
            dirty={dirty}
            saving={saving}
            saved={savedAt !== null || !!justSaved}
            error={error}
            onSave={save}
            onExportPdf={exportPdf}
            onExportWord={exportWord}
            form={form}
            preview={<DeliveryPreview data={data} profile={profile} />}
        />
    );
}
