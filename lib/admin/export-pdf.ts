"use client";

import type { Content, TableCell, TDocumentDefinitions } from "pdfmake/interfaces";
import type { CompanyProfile, DeliveryData, InvoiceData } from "./types";
import { companyMeta } from "./defaults";
import { formatDate, formatNumber, invoiceTotal, lineTotal } from "./format";

export async function imageAsDataUrl(src: string): Promise<string> {
    if (src.startsWith("data:")) return src;
    const blob = await (await fetch(src)).blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

async function loadPdfMake() {
    const [pdfMakeModule, vfsModule] = await Promise.all([
        import("pdfmake/build/pdfmake"),
        import("pdfmake/build/vfs_fonts"),
    ]);
    const pdfMake = ((pdfMakeModule as { default?: unknown }).default ?? pdfMakeModule) as typeof import("pdfmake/build/pdfmake");
    const vfs = ((vfsModule as { default?: unknown }).default ?? vfsModule) as Parameters<typeof pdfMake.addVirtualFileSystem>[0];
    pdfMake.addVirtualFileSystem(vfs);
    return pdfMake;
}

const BLUE = "#2e74b5";

export async function exportInvoicePdf(data: InvoiceData, number: number | string, profile: CompanyProfile, fileName: string) {
    const [pdfMake, logo] = await Promise.all([loadPdfMake(), imageAsDataUrl(companyMeta[data.company].logo)]);

    const label = (text: string, bold = false): TableCell => ({ text, alignment: "center", fontSize: 9, bold });
    const value = (text: string, bold = false): TableCell => ({ text, alignment: "center", fontSize: 10, bold });

    const rows = [...data.items];
    while (rows.length < 6) rows.push({ description: "", quantity: 0, rate: 0 });

    const doc: TDocumentDefinitions = {
        pageSize: "A4",
        pageMargins: [48, 48, 48, 48],
        defaultStyle: { fontSize: 10 },
        info: { title: `Invoice ${number}`, author: profile.displayName },
        content: [
            {
                columns: [
                    { image: logo, width: 60 },
                    {
                        width: "*",
                        margin: [12, 10, 0, 0],
                        stack: [
                            { text: profile.displayName, bold: true, fontSize: 13 },
                            { text: data.title, fontSize: 11, margin: [0, 4, 0, 0] },
                        ],
                    },
                    { width: "auto", text: "INVOICE", color: BLUE, bold: true, fontSize: 20, margin: [0, 14, 0, 0] },
                ],
                margin: [0, 0, 0, 24],
            },
            {
                table: {
                    widths: ["52%", "22%", "*"],
                    body: [
                        [{ text: profile.address, bold: true, fontSize: 9 }, label("DATE"), value(formatDate(data.date))],
                        [
                            {
                                rowSpan: 4,
                                stack: [
                                    { text: "BILL TO:", bold: true, background: "#d9d9d9", margin: [0, 0, 0, 3] },
                                    { text: data.billToName, bold: true },
                                    { text: data.billToAddress },
                                ],
                            },
                            label("INVOICE"),
                            value(String(number), true),
                        ],
                        [{}, label("CUSTOMER ID"), value(data.customerId)],
                        [{}, label("DUE DATE"), value(formatDate(data.dueDate))],
                        [{}, label("TIN NO", true), value(data.tin)],
                    ],
                },
                margin: [0, 0, 0, 22],
            },
            {
                table: {
                    headerRows: 1,
                    widths: ["38%", "*", "*", "*"],
                    body: [
                        ["DESCRIPTION", "QUANTITY", "RATE", `TOTAL AMOUNT IN ${data.currencyLabel}`].map(
                            (t): TableCell => ({ text: t, bold: true, alignment: "center", fontSize: 10.5 }),
                        ),
                        ...rows.map((item): TableCell[] => [
                            item.description || " ",
                            item.quantity ? formatNumber(item.quantity) : "",
                            item.rate ? formatNumber(item.rate) : "",
                            lineTotal(item) ? formatNumber(lineTotal(item)) : "",
                        ]),
                        [{ text: "TOTAL", bold: true, alignment: "right", colSpan: 3 }, {}, {}, { text: formatNumber(invoiceTotal(data.items)), bold: true }],
                    ],
                },
                margin: [0, 0, 0, 22],
            },
            {
                columns: [
                    {
                        width: "60%",
                        table: {
                            widths: [110, "*"],
                            body: [
                                [{ text: "ACCOUNT NAME", bold: true, fontSize: 8.5 }, data.accountName],
                                [{ text: "ACCOUNT NUMBER", bold: true, fontSize: 8.5 }, data.accountNumber],
                                [{ text: "BANK", bold: true, fontSize: 8.5 }, data.bankName],
                            ],
                        },
                    },
                    { width: "*", text: "" },
                ],
            },
            ...(data.notes ? [{ text: data.notes, margin: [0, 18, 0, 0] } as Content] : []),
        ],
    };

    await pdfMake.createPdf(doc).download(fileName);
}

export async function exportDeliveryPdf(data: DeliveryData, profile: CompanyProfile, fileName: string) {
    const [pdfMake, logo] = await Promise.all([loadPdfMake(), imageAsDataUrl(companyMeta[data.company].logo)]);

    const blankLine: Content = { canvas: [{ type: "line", x1: 0, y1: 0, x2: 170, y2: 0, lineWidth: 0.8 }], margin: [0, 34, 0, 0] };
    const fillerHeight = Math.max(60, 300 - data.items.length * 60);

    const doc: TDocumentDefinitions = {
        pageSize: "A4",
        pageMargins: [56, 44, 56, 44],
        defaultStyle: { fontSize: 11 },
        info: { title: `Delivery note ${data.invoiceNumber}`, author: profile.displayName },
        content: [
            { image: logo, width: 72, alignment: "center" },
            { text: profile.displayName, bold: true, alignment: "center", margin: [0, 6, 0, 18] },
            { text: "DELIVERY NOTE", bold: true, decoration: "underline", alignment: "center", fontSize: 13, margin: [0, 0, 0, 22] },
            {
                columns: [
                    {
                        width: "*",
                        stack: [
                            { text: ["Delivery Date: ", { text: formatDate(data.date), decoration: "underline" }] },
                            { text: `Invoice No: ${data.invoiceNumber}`, margin: [0, 12, 0, 0] },
                        ],
                    },
                    {
                        width: "38%",
                        margin: [0, 26, 0, 0],
                        stack: [
                            { text: "Delivery To:" },
                            { text: data.deliveryToVessel, bold: true, decoration: "underline", margin: [0, 8, 0, 0] },
                            { text: data.deliveryToLocation, bold: true, decoration: "underline", margin: [0, 8, 0, 0] },
                        ],
                    },
                ],
                margin: [0, 0, 0, 22],
            },
            { text: data.intro, margin: [0, 0, 0, 8] },
            {
                table: {
                    headerRows: 1,
                    widths: ["9%", "19%", "30%", "16%", "*"],
                    heights: (row: number) => (row === data.items.length + 1 ? fillerHeight : 0),
                    body: [
                        ["S/NO", "VESSEL DETAILS", "PRODUCT DESCRIPTION", "QUANTITY", "COMMENTS"].map(
                            (t): TableCell => ({ text: t, bold: true, alignment: "center", fontSize: 10 }),
                        ),
                        ...data.items.map((item, i): TableCell[] => [
                            { text: String(i + 1), bold: true, alignment: "center" },
                            item.vessel,
                            item.product,
                            item.quantity,
                            item.comments.toUpperCase(),
                        ]),
                        ["", "", "", "", ""],
                    ],
                },
                layout: {
                    // Outer border and header line only, like the paper form.
                    hLineWidth: (i, node) => (i === 0 || i === 1 || i === node.table.body.length ? 0.8 : 0),
                    vLineWidth: () => 0.8,
                },
                margin: [0, 0, 0, 22],
            },
            { text: data.signInstruction, margin: [0, 0, 0, 16] },
            {
                columns: [
                    {
                        width: "55%",
                        stack: [
                            { text: "Delivered by:" },
                            { text: data.deliveredByName, bold: true, decoration: "underline", margin: [0, 6, 0, 0] },
                            data.signature
                                ? { image: await imageAsDataUrl(data.signature), fit: [170, 60], margin: [0, 6, 0, 0] }
                                : blankLine,
                        ],
                    },
                    {
                        width: "*",
                        stack: [
                            { text: "Received by:" },
                            { text: data.receivedByName || " ", bold: true, decoration: data.receivedByName ? "underline" : undefined, margin: [0, 6, 0, 0] },
                            blankLine,
                            { text: "Signature / Date", fontSize: 9, margin: [0, 3, 0, 0] },
                        ],
                    },
                ],
            },
        ],
    };

    await pdfMake.createPdf(doc).download(fileName);
}
