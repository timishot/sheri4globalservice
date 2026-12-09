"use client";

import {
    AlignmentType,
    BorderStyle,
    Document,
    HeightRule,
    ImageRun,
    Packer,
    Paragraph,
    ShadingType,
    Table,
    TableCell,
    TableRow,
    TextRun,
    VerticalMergeType,
    WidthType,
    type ITableCellOptions,
} from "docx";
import type { CompanyProfile, DeliveryData, InvoiceData } from "./types";
import { companyMeta } from "./defaults";
import { formatDate, formatNumber, invoiceTotal, lineTotal } from "./format";

async function loadImage(src: string) {
    const blob = await (await fetch(src)).blob();
    const data = await blob.arrayBuffer();
    const { width, height } = await new Promise<{ width: number; height: number }>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = reject;
        img.src = URL.createObjectURL(blob);
    });
    return { data, width, height };
}

const fit = (w: number, h: number, maxW: number, maxH: number) => {
    const s = Math.min(maxW / w, maxH / h, 1);
    return { width: Math.round(w * s), height: Math.round(h * s) };
};

function download(blob: Blob, fileName: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const FONT = "Arial";
const text = (t: string, opts: { bold?: boolean; size?: number; underline?: boolean; color?: string } = {}) =>
    new TextRun({ text: t, font: FONT, bold: opts.bold, size: (opts.size ?? 10) * 2, underline: opts.underline ? {} : undefined, color: opts.color });

const para = (
    runs: TextRun | TextRun[] | string,
    opts: { align?: (typeof AlignmentType)[keyof typeof AlignmentType]; after?: number; before?: number } = {},
) =>
    new Paragraph({
        children: typeof runs === "string" ? [text(runs)] : Array.isArray(runs) ? runs : [runs],
        alignment: opts.align,
        spacing: { after: opts.after ?? 0, before: opts.before ?? 0 },
    });

/** Multi-line text becomes one paragraph per line. */
const lines = (t: string, opts: Parameters<typeof text>[1] = {}) =>
    (t || " ").split("\n").map((l) => para(text(l, opts)));

const cell = (children: Paragraph[], opts: Partial<ITableCellOptions> = {}) =>
    new TableCell({ children, margins: { top: 60, bottom: 60, left: 100, right: 100 }, ...opts });

const pct = (n: number) => ({ size: n * 50, type: WidthType.PERCENTAGE });

export async function exportInvoiceDocx(data: InvoiceData, number: number | string, profile: CompanyProfile, fileName: string) {
    const logo = await loadImage(companyMeta[data.company].logo);
    const center = { align: AlignmentType.CENTER };

    const rows = [...data.items];
    while (rows.length < 6) rows.push({ description: "", quantity: 0, rate: 0 });

    const header = new Table({
        width: pct(100),
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE } },
        rows: [
            new TableRow({
                children: [
                    new TableCell({ width: pct(14), children: [new Paragraph({ children: [new ImageRun({ type: "png", data: logo.data, transformation: fit(logo.width, logo.height, 72, 72) })] })] }),
                    new TableCell({ width: pct(60), children: [para(text(profile.displayName, { bold: true, size: 13 }), { before: 160 }), para(text(data.title, { size: 11 }), { before: 60 })] }),
                    new TableCell({ width: pct(26), children: [para(text("INVOICE", { bold: true, size: 20, color: "2E74B5" }), { align: AlignmentType.RIGHT, before: 200 })] }),
                ],
            }),
        ],
    });

    const label = (t: string, bold = false) => cell([para(text(t, { size: 9, bold }), center)], { width: pct(22) });
    const value = (t: string, bold = false) => cell([para(text(t, { bold }), center)], { width: pct(26) });

    const details = new Table({
        width: pct(100),
        rows: [
            new TableRow({ children: [cell([para(text(profile.address, { bold: true, size: 9 }))], { width: pct(52) }), label("DATE"), value(formatDate(data.date))] }),
            new TableRow({
                children: [
                    cell(
                        [
                            para(new TextRun({ text: "BILL TO:", font: FONT, bold: true, size: 20, shading: { type: ShadingType.CLEAR, fill: "D9D9D9", color: "auto" } }), { after: 60 }),
                            para(text(data.billToName, { bold: true })),
                            ...lines(data.billToAddress),
                        ],
                        { width: pct(52), verticalMerge: VerticalMergeType.RESTART },
                    ),
                    label("INVOICE"),
                    value(String(number), true),
                ],
            }),
            new TableRow({ children: [cell([para("")], { verticalMerge: VerticalMergeType.CONTINUE }), label("CUSTOMER ID"), value(data.customerId)] }),
            new TableRow({ children: [cell([para("")], { verticalMerge: VerticalMergeType.CONTINUE }), label("DUE DATE"), value(formatDate(data.dueDate))] }),
            new TableRow({ children: [cell([para("")], { verticalMerge: VerticalMergeType.CONTINUE }), label("TIN NO", true), value(data.tin)] }),
        ],
    });

    const items = new Table({
        width: pct(100),
        rows: [
            new TableRow({
                tableHeader: true,
                children: ["DESCRIPTION", "QUANTITY", "RATE", `TOTAL AMOUNT IN ${data.currencyLabel}`].map((t, i) =>
                    cell([para(text(t, { bold: true, size: 10.5 }), center)], { width: pct(i === 0 ? 38 : 62 / 3) }),
                ),
            }),
            ...rows.map(
                (item) =>
                    new TableRow({
                        children: [
                            item.description || " ",
                            item.quantity ? formatNumber(item.quantity) : "",
                            item.rate ? formatNumber(item.rate) : "",
                            lineTotal(item) ? formatNumber(lineTotal(item)) : "",
                        ].map((t) => cell([para(t)])),
                    }),
            ),
            new TableRow({
                children: [
                    cell([para(text("TOTAL", { bold: true }), { align: AlignmentType.RIGHT })], { columnSpan: 3 }),
                    cell([para(text(formatNumber(invoiceTotal(data.items)), { bold: true }))]),
                ],
            }),
        ],
    });

    const bank = new Table({
        width: pct(60),
        rows: [
            ["ACCOUNT NAME", data.accountName],
            ["ACCOUNT NUMBER", data.accountNumber],
            ["BANK", data.bankName],
        ].map(([k, v]) => new TableRow({ children: [cell([para(text(k, { bold: true, size: 8.5 }))], { width: pct(40) }), cell([para(v)])] })),
    });

    const spacer = () => para("", { after: 280 });
    const doc = new Document({
        creator: profile.displayName,
        title: `Invoice ${number}`,
        sections: [
            {
                properties: { page: { margin: { top: 900, bottom: 900, left: 900, right: 900 } } },
                children: [header, spacer(), details, spacer(), items, spacer(), bank, ...(data.notes ? [spacer(), ...lines(data.notes)] : [])],
            },
        ],
    });

    download(await Packer.toBlob(doc), fileName);
}

export async function exportDeliveryDocx(data: DeliveryData, profile: CompanyProfile, fileName: string) {
    const logo = await loadImage(companyMeta[data.company].logo);
    const signature = data.signature ? await loadImage(data.signature) : null;
    const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
    const noBorders = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
    const t = (s: string, o: Parameters<typeof text>[1] = {}) => text(s, { size: 11, ...o });

    const topInfo = new Table({
        width: pct(100),
        borders: noBorders,
        rows: [
            new TableRow({
                children: [
                    new TableCell({
                        width: pct(60),
                        children: [
                            para([t("Delivery Date: "), t(formatDate(data.date), { underline: true })], { after: 200 }),
                            para(t(`Invoice No: ${data.invoiceNumber}`)),
                        ],
                    }),
                    new TableCell({
                        width: pct(40),
                        children: [
                            para(t("Delivery To:"), { before: 300, after: 120 }),
                            para(t(data.deliveryToVessel, { bold: true, underline: true }), { after: 120 }),
                            para(t(data.deliveryToLocation, { bold: true, underline: true })),
                        ],
                    }),
                ],
            }),
        ],
    });

    const colWidths = [9, 19, 30, 16, 26];
    const noRowLines = { top: none, bottom: none };
    const itemsTable = new Table({
        width: pct(100),
        rows: [
            new TableRow({
                tableHeader: true,
                children: ["S/NO", "VESSEL DETAILS", "PRODUCT DESCRIPTION", "QUANTITY", "COMMENTS"].map((h, i) =>
                    cell([para(t(h, { bold: true, size: 10 }), { align: AlignmentType.CENTER })], { width: pct(colWidths[i]) }),
                ),
            }),
            ...data.items.map(
                (item, i) =>
                    new TableRow({
                        children: [
                            cell([para(t(String(i + 1), { bold: true }), { align: AlignmentType.CENTER })], { borders: noRowLines }),
                            cell([para(t(item.vessel))], { borders: noRowLines }),
                            cell([para(t(item.product))], { borders: noRowLines }),
                            cell([para(t(item.quantity))], { borders: noRowLines }),
                            cell([para(t(item.comments.toUpperCase()))], { borders: noRowLines }),
                        ],
                    }),
            ),
            new TableRow({
                height: { value: Math.max(1000, 5000 - data.items.length * 1000), rule: HeightRule.ATLEAST },
                children: colWidths.map(() => cell([para("")], { borders: { top: none } })),
            }),
        ],
    });

    const signLine = () =>
        new Paragraph({ children: [], spacing: { before: 600 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } }, indent: { right: 1800 } });

    const signatures = new Table({
        width: pct(100),
        borders: noBorders,
        rows: [
            new TableRow({
                children: [
                    new TableCell({
                        width: pct(55),
                        children: [
                            para(t("Delivered by:")),
                            para(t(data.deliveredByName, { bold: true, underline: true }), { before: 120 }),
                            signature
                                ? new Paragraph({
                                      spacing: { before: 120 },
                                      children: [new ImageRun({ type: "png", data: signature.data, transformation: fit(signature.width, signature.height, 220, 70) })],
                                  })
                                : signLine(),
                        ],
                    }),
                    new TableCell({
                        width: pct(45),
                        children: [
                            para(t("Received by:")),
                            para(t(data.receivedByName || " ", { bold: true, underline: !!data.receivedByName }), { before: 120 }),
                            signLine(),
                            para(t("Signature / Date", { size: 9 }), { before: 60 }),
                        ],
                    }),
                ],
            }),
        ],
    });

    const doc = new Document({
        creator: profile.displayName,
        title: `Delivery note ${data.invoiceNumber}`,
        sections: [
            {
                properties: { page: { margin: { top: 800, bottom: 800, left: 1000, right: 1000 } } },
                children: [
                    new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [new ImageRun({ type: "png", data: logo.data, transformation: fit(logo.width, logo.height, 90, 90) })],
                    }),
                    para(t(profile.displayName, { bold: true }), { align: AlignmentType.CENTER, before: 80, after: 300 }),
                    para(t("DELIVERY NOTE", { bold: true, underline: true, size: 13 }), { align: AlignmentType.CENTER, after: 360 }),
                    topInfo,
                    para(t(data.intro), { before: 360, after: 120 }),
                    itemsTable,
                    para(t(data.signInstruction), { before: 360, after: 240 }),
                    signatures,
                ],
            },
        ],
    });

    download(await Packer.toBlob(doc), fileName);
}
