import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/session";
import { getDocument, getSettings } from "@/lib/admin/db";
import { blankDelivery, deliveryFromInvoice, today } from "@/lib/admin/defaults";
import type { CompanyKey, DeliveryData, InvoiceData } from "@/lib/admin/types";
import DeliveryEditor from "@/components/admin/DeliveryEditor";

export const metadata: Metadata = { title: "New delivery note" };

export default async function NewDeliveryNotePage({
    searchParams,
}: {
    searchParams: Promise<{ from?: string; invoice?: string; company?: string }>;
}) {
    await requireAdmin();
    const { from, invoice, company } = await searchParams;
    const settings = await getSettings();

    let initial: DeliveryData;
    const previous = from ? await getDocument<DeliveryData>("delivery", Number(from)) : null;
    const sourceInvoice = invoice ? await getDocument<InvoiceData>("invoice", Number(invoice)) : null;

    if (previous) {
        // "Duplicate": copy a previous note, dated today.
        initial = { ...previous.data, date: today() };
    } else if (sourceInvoice) {
        initial = deliveryFromInvoice(sourceInvoice.data, sourceInvoice.number, settings);
    } else {
        initial = blankDelivery((company === "sheri4" ? "sheri4" : "rotak") as CompanyKey, settings);
    }

    return <DeliveryEditor key={`${from}-${invoice}`} id={null} initial={initial} settings={settings} />;
}
