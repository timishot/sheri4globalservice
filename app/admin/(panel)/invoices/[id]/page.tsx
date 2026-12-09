import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/session";
import { getDocument, getSettings, nextInvoiceNumber } from "@/lib/admin/db";
import type { InvoiceData } from "@/lib/admin/types";
import InvoiceEditor from "@/components/admin/InvoiceEditor";

export const metadata: Metadata = { title: "Invoice" };

export default async function EditInvoicePage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ saved?: string }>;
}) {
    await requireAdmin();
    const { id } = await params;
    const { saved } = await searchParams;
    const doc = getDocument<InvoiceData>("invoice", Number(id));
    if (!doc) notFound();

    return (
        <InvoiceEditor
            key={`${doc.id}-${doc.updatedAt}`}
            id={doc.id}
            number={doc.number}
            initial={doc.data}
            settings={getSettings()}
            nextNumbers={{ rotak: nextInvoiceNumber("rotak"), sheri4: nextInvoiceNumber("sheri4") }}
            justSaved={saved === "1"}
        />
    );
}
