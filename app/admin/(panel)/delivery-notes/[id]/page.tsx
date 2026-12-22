import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/session";
import { getDocument, getSettings } from "@/lib/admin/db";
import type { DeliveryData } from "@/lib/admin/types";
import DeliveryEditor from "@/components/admin/DeliveryEditor";

export const metadata: Metadata = { title: "Delivery note" };

export default async function EditDeliveryNotePage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ saved?: string }>;
}) {
    await requireAdmin();
    const { id } = await params;
    const { saved } = await searchParams;
    const doc = await getDocument<DeliveryData>("delivery", Number(id));
    if (!doc) notFound();

    return (
        <DeliveryEditor
            key={`${doc.id}-${doc.updatedAt}`}
            id={doc.id}
            initial={doc.data}
            settings={await getSettings()}
            justSaved={saved === "1"}
        />
    );
}
