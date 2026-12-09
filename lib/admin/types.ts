// Shared shapes for the admin document tools (safe to import on client and server).

export type CompanyKey = "rotak" | "sheri4";
export type DocType = "invoice" | "delivery";

export interface CompanyProfile {
    /** Large heading at the top of documents, e.g. "ROTAK GLOBAL LOGISTICS LTD". */
    displayName: string;
    /** Address line shown in the invoice "from" box. */
    address: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    /** Used when the first invoice for this company is saved. */
    startInvoiceNumber: number;
}

export interface Settings {
    companies: Record<CompanyKey, CompanyProfile>;
    /** Default "Delivered by" person on new delivery notes. */
    deliveredByName: string;
    /** PNG data URL of the default signature, or "". */
    signature: string;
}

export interface InvoiceItem {
    description: string;
    quantity: number;
    rate: number;
}

export interface InvoiceData {
    company: CompanyKey;
    title: string;
    date: string; // yyyy-mm-dd
    dueDate: string;
    customerId: string;
    tin: string;
    billToName: string;
    billToAddress: string; // multi-line
    items: InvoiceItem[];
    currencyLabel: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    notes: string;
}

export interface DeliveryItem {
    vessel: string;
    product: string;
    quantity: string;
    comments: string;
}

export interface DeliveryData {
    company: CompanyKey;
    invoiceNumber: string;
    date: string;
    deliveryToVessel: string;
    deliveryToLocation: string;
    intro: string;
    items: DeliveryItem[];
    signInstruction: string;
    deliveredByName: string;
    signature: string; // PNG data URL or ""
    receivedByName: string;
}

export interface DocRecord<T> {
    id: number;
    type: DocType;
    company: CompanyKey;
    number: number;
    data: T;
    createdAt: string;
    updatedAt: string;
}

export type SaveResult =
    | { ok: true; id: number; number: number }
    | { ok: false; error: string };
