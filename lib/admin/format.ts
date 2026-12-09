import type { InvoiceItem } from "./types";

export const lineTotal = (item: InvoiceItem) => (Number(item.quantity) || 0) * (Number(item.rate) || 0);

export const invoiceTotal = (items: InvoiceItem[]) => items.reduce((sum, i) => sum + lineTotal(i), 0);

export const formatNumber = (n: number) =>
    Number.isFinite(n) ? n.toLocaleString("en-NG", { maximumFractionDigits: 2 }) : "";

/** yyyy-mm-dd → dd/mm/yyyy, as on the paper documents. */
export function formatDate(iso: string) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso ?? "";
}

export const safeFileName = (s: string) => s.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase();
