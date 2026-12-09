import type { CompanyKey, DeliveryData, InvoiceData, Settings } from "./types";

export const companyKeys: CompanyKey[] = ["rotak", "sheri4"];

export const companyMeta: Record<CompanyKey, { label: string; logo: string }> = {
    rotak: { label: "Rotak Global Logistics", logo: "/assets/images/rotak-logo.png" },
    sheri4: { label: "Sheri4 Logistics", logo: "/assets/images/sheri4-logo.png" },
};

// Bank details are deliberately blank: they are entered once in Admin → Settings
// and stored in the server database, not in source control.
export const defaultSettings: Settings = {
    companies: {
        rotak: {
            displayName: "ROTAK GLOBAL LOGISTICS LTD",
            address: "Rotak Global Logistics Ltd, 56 Refinery Road, Elenwo, Port Harcourt",
            bankName: "",
            accountName: "",
            accountNumber: "",
            startInvoiceNumber: 2351,
        },
        sheri4: {
            displayName: "SHERI4 LOGISTICS LTD",
            address: "Sheri4 Logistics Ltd, 56 Refinery Road, Elenwo, Port Harcourt",
            bankName: "",
            accountName: "",
            accountNumber: "",
            startInvoiceNumber: 1884,
        },
    },
    deliveredByName: "",
    signature: "",
};

export const today = () => new Date().toISOString().slice(0, 10);

export function blankInvoice(company: CompanyKey, settings: Settings): InvoiceData {
    const profile = settings.companies[company];
    return {
        company,
        title: "ProForma Invoice",
        date: today(),
        dueDate: today(),
        customerId: "",
        tin: "",
        billToName: "",
        billToAddress: "",
        items: [{ description: "SUPPLY OF DIESEL", quantity: 0, rate: 0 }],
        currencyLabel: "NAIRA",
        bankName: profile.bankName,
        accountName: profile.accountName,
        accountNumber: profile.accountNumber,
        notes: "",
    };
}

export function blankDelivery(company: CompanyKey, settings: Settings): DeliveryData {
    return {
        company,
        invoiceNumber: "",
        date: today(),
        deliveryToVessel: "",
        deliveryToLocation: "",
        intro: "Kindly confirm the receipt of product as stated below:",
        items: [{ vessel: "", product: "AGO", quantity: "", comments: "AGO DELIVERED IN GOOD CONDITION" }],
        signInstruction: "Please, sign in the appropriate column below",
        deliveredByName: settings.deliveredByName,
        signature: settings.signature,
        receivedByName: "",
    };
}

/** Pre-fill a delivery note from a saved invoice. */
export function deliveryFromInvoice(invoice: InvoiceData, invoiceNumber: number, settings: Settings): DeliveryData {
    const base = blankDelivery(invoice.company, settings);
    const firstAddressLine = invoice.billToAddress.split("\n")[0]?.trim() ?? "";
    const vessel = firstAddressLine || invoice.billToName;
    return {
        ...base,
        invoiceNumber: String(invoiceNumber),
        deliveryToVessel: vessel,
        items: invoice.items
            .filter((i) => i.description.trim())
            .map((i) => ({
                vessel,
                product: i.description.replace(/^supply of\s+/i, "").toUpperCase() === "DIESEL" ? "AGO" : i.description,
                quantity: i.quantity ? i.quantity.toLocaleString("en-NG") : "",
                comments: base.items[0].comments,
            })),
    };
}
