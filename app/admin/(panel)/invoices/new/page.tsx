import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/session";
import { getDocument, getSettings, nextInvoiceNumber } from "@/lib/admin/db";
import { blankInvoice, today } from "@/lib/admin/defaults";
import type { CompanyKey, InvoiceData } from "@/lib/admin/types";
import InvoiceEditor from "@/components/admin/InvoiceEditor";

export const metadata: Metadata = { title: "New invoice" };

export default async function NewInvoicePage({
    searchParams,
}: {
    searchParams: Promise<{ from?: string; company?: string }>;
}) {
    await requireAdmin();
    const { from, company } = await searchParams;
    const settings = await getSettings();

    // "Duplicate": start from a previous invoice, with today's dates.
    const source = from ? await getDocument<InvoiceData>("invoice", Number(from)) : null;
    const startCompany: CompanyKey = company === "sheri4" ? "sheri4" : "rotak";
    const initial: InvoiceData = source
        ? { ...source.data, date: today(), dueDate: today() }
        : blankInvoice(startCompany, settings);

    return (
        <InvoiceEditor
            key={from ?? "blank"}
            id={null}
            number={null}
            initial={initial}
            settings={settings}
            nextNumbers={{ rotak: await nextInvoiceNumber("rotak"), sheri4: await nextInvoiceNumber("sheri4") }}
        />
    );
}
