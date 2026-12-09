"use client";

import { useState } from "react";
import { Check, Loader2, Save } from "lucide-react";
import { saveSettings } from "@/lib/admin/actions";
import { companyKeys, companyMeta } from "@/lib/admin/defaults";
import type { CompanyKey, CompanyProfile, Settings } from "@/lib/admin/types";
import SignaturePad from "./SignaturePad";

export default function SettingsForm({ initial }: { initial: Settings }) {
    const [settings, setSettings] = useState(initial);
    const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

    const setCompany = (c: CompanyKey, patch: Partial<CompanyProfile>) => {
        setSettings((s) => ({ ...s, companies: { ...s.companies, [c]: { ...s.companies[c], ...patch } } }));
        setState("idle");
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setState("saving");
        try {
            await saveSettings(settings);
            setState("saved");
        } catch {
            setState("error");
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold">Settings</h1>
                    <p className="text-sm text-slate-500">Defaults used when you create new invoices and delivery notes.</p>
                </div>
                <button disabled={state === "saving"} className="btn btn-primary disabled:opacity-60">
                    {state === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : state === "saved" ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                    {state === "saved" ? "Saved" : "Save settings"}
                </button>
            </div>
            {state === "error" && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">Could not save settings. Try again.</p>}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {companyKeys.map((c) => {
                    const p = settings.companies[c];
                    return (
                        <section key={c} className="admin-card space-y-3">
                            <h2 className="text-lg font-semibold">{companyMeta[c].label}</h2>
                            <div>
                                <label className="admin-label" htmlFor={`${c}-name`}>Name on documents</label>
                                <input id={`${c}-name`} className="admin-input" value={p.displayName} onChange={(e) => setCompany(c, { displayName: e.target.value })} />
                            </div>
                            <div>
                                <label className="admin-label" htmlFor={`${c}-addr`}>Address line</label>
                                <input id={`${c}-addr`} className="admin-input" value={p.address} onChange={(e) => setCompany(c, { address: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div>
                                    <label className="admin-label" htmlFor={`${c}-accname`}>Account name</label>
                                    <input id={`${c}-accname`} className="admin-input" value={p.accountName} onChange={(e) => setCompany(c, { accountName: e.target.value })} />
                                </div>
                                <div>
                                    <label className="admin-label" htmlFor={`${c}-accno`}>Account number</label>
                                    <input id={`${c}-accno`} inputMode="numeric" className="admin-input" value={p.accountNumber} onChange={(e) => setCompany(c, { accountNumber: e.target.value })} />
                                </div>
                                <div>
                                    <label className="admin-label" htmlFor={`${c}-bank`}>Bank</label>
                                    <input id={`${c}-bank`} className="admin-input" value={p.bankName} onChange={(e) => setCompany(c, { bankName: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <label className="admin-label" htmlFor={`${c}-start`}>Start invoice numbers from</label>
                                <input
                                    id={`${c}-start`}
                                    type="number"
                                    min={1}
                                    className="admin-input sm:w-40"
                                    value={p.startInvoiceNumber}
                                    onChange={(e) => setCompany(c, { startInvoiceNumber: Number(e.target.value) })}
                                />
                                <p className="mt-1 text-xs text-slate-500">New invoices use this number, or one more than the highest saved invoice, whichever is larger.</p>
                            </div>
                        </section>
                    );
                })}
            </div>

            <section className="admin-card space-y-3 lg:w-1/2">
                <h2 className="text-lg font-semibold">Delivery notes</h2>
                <div>
                    <label className="admin-label" htmlFor="delivered-by">Default &ldquo;Delivered by&rdquo; name</label>
                    <input
                        id="delivered-by"
                        className="admin-input"
                        value={settings.deliveredByName}
                        onChange={(e) => {
                            setSettings((s) => ({ ...s, deliveredByName: e.target.value }));
                            setState("idle");
                        }}
                    />
                </div>
                <div>
                    <p className="admin-label">Default signature</p>
                    <SignaturePad
                        value={settings.signature}
                        onChange={(v) => {
                            setSettings((s) => ({ ...s, signature: v }));
                            setState("idle");
                        }}
                    />
                </div>
            </section>
        </form>
    );
}
