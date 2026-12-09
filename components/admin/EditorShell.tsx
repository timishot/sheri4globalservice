"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Eye, FileDown, FileType2, Loader2, Pencil, Save, Trash2 } from "lucide-react";
import { deleteDocument } from "@/lib/admin/actions";
import type { DocType } from "@/lib/admin/types";
import ScaledPaper from "./ScaledPaper";

interface EditorShellProps {
    type: DocType;
    id: number | null;
    title: string;
    backHref: string;
    duplicateHref?: string;
    extraActions?: React.ReactNode;
    dirty: boolean;
    saving: boolean;
    saved: boolean;
    error: string;
    onSave: () => void;
    onExportPdf: () => Promise<void>;
    onExportWord: () => Promise<void>;
    form: React.ReactNode;
    preview: React.ReactNode;
}

export default function EditorShell(props: EditorShellProps) {
    const { type, id, title, backHref, duplicateHref, extraActions, dirty, saving, saved, error, onSave } = props;
    const [tab, setTab] = useState<"edit" | "preview">("edit");
    const [exporting, setExporting] = useState<"pdf" | "word" | null>(null);
    const [exportError, setExportError] = useState("");
    const [deleting, startDelete] = useTransition();

    // Warn before leaving with unsaved changes.
    useEffect(() => {
        if (!dirty) return;
        const handler = (e: BeforeUnloadEvent) => e.preventDefault();
        window.addEventListener("beforeunload", handler);
        return () => window.removeEventListener("beforeunload", handler);
    }, [dirty]);

    const runExport = async (kind: "pdf" | "word") => {
        setExporting(kind);
        setExportError("");
        try {
            await (kind === "pdf" ? props.onExportPdf() : props.onExportWord());
        } catch (e) {
            console.error(e);
            setExportError("Export failed. Please try again.");
        } finally {
            setExporting(null);
        }
    };

    const remove = () => {
        if (!id) return;
        if (!window.confirm("Delete this document permanently? This cannot be undone.")) return;
        startDelete(() => deleteDocument(type, id));
    };

    return (
        <div className="space-y-4">
            {/* Toolbar */}
            <div className="sticky top-[53px] z-30 -mx-3 flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-100/95 px-3 py-3 backdrop-blur sm:-mx-6 sm:px-6">
                <Link href={backHref} className="btn-sm text-slate-600 hover:bg-white" title="Back"><ArrowLeft className="h-4 w-4" /></Link>
                <h1 className="mr-auto text-lg font-bold sm:text-xl">{title}</h1>

                <span className="hidden text-xs text-slate-500 md:inline">
                    {saving ? "Saving…" : dirty ? "Unsaved changes" : saved ? <span className="inline-flex items-center gap-1 text-green-700"><Check className="h-3.5 w-3.5" /> Saved</span> : null}
                </span>

                {extraActions}
                {duplicateHref && (
                    <Link href={duplicateHref} className="btn-sm border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" title="Start a new document from this one">
                        <Copy className="h-4 w-4" /> <span className="hidden sm:inline">Duplicate</span>
                    </Link>
                )}
                <button type="button" onClick={() => runExport("pdf")} disabled={!!exporting} className="btn-sm border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-60">
                    {exporting === "pdf" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />} PDF
                </button>
                <button type="button" onClick={() => runExport("word")} disabled={!!exporting} className="btn-sm border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-60">
                    {exporting === "word" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileType2 className="h-4 w-4" />} Word
                </button>
                <button type="button" onClick={onSave} disabled={saving} className="btn-sm bg-primary px-4 text-white hover:bg-primary-dark disabled:opacity-60">
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {id || type === "delivery" ? "Save" : "Save & assign number"}
                </button>
            </div>

            {(error || exportError) && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error || exportError}</p>}

            {/* Mobile: switch between form and preview */}
            <div className="flex rounded-lg bg-white p-1 shadow-sm ring-1 ring-slate-200 xl:hidden">
                {(["edit", "preview"] as const).map((t) => (
                    <button
                        key={t}
                        type="button"
                        onClick={() => setTab(t)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-semibold ${tab === t ? "bg-secondary text-white" : "text-slate-600"}`}
                    >
                        {t === "edit" ? <Pencil className="h-4 w-4" /> : <Eye className="h-4 w-4" />} {t === "edit" ? "Edit" : "Preview"}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className={`${tab === "edit" ? "" : "hidden"} space-y-4 xl:block`}>
                    {props.form}
                    {id && (
                        <button type="button" onClick={remove} disabled={deleting} className="btn-sm text-red-600 hover:bg-red-50">
                            <Trash2 className="h-4 w-4" /> {deleting ? "Deleting…" : "Delete this document"}
                        </button>
                    )}
                </div>
                <div className={`${tab === "preview" ? "" : "hidden"} xl:block`}>
                    <div className="xl:sticky xl:top-[120px]">
                        <ScaledPaper>{props.preview}</ScaledPaper>
                    </div>
                </div>
            </div>
        </div>
    );
}
