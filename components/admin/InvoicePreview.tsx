/* eslint-disable @next/next/no-img-element -- plain <img> keeps the paper preview identical to exports */
import type { CompanyProfile, InvoiceData } from "@/lib/admin/types";
import { companyMeta } from "@/lib/admin/defaults";
import { formatDate, formatNumber, invoiceTotal, lineTotal } from "@/lib/admin/format";

const MIN_ROWS = 6;

export default function InvoicePreview({
    data,
    number,
    profile,
}: {
    data: InvoiceData;
    number: number | string;
    profile: CompanyProfile;
}) {
    const rows = [...data.items];
    while (rows.length < MIN_ROWS) rows.push({ description: "", quantity: 0, rate: 0 });
    const total = invoiceTotal(data.items);

    return (
        <div className="doc-paper">
            {/* Header */}
            <div className="mb-8 flex items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                    <img src={companyMeta[data.company].logo} alt="" className="h-20 w-20 object-contain" />
                    <div>
                        <p className="text-[17px] font-bold">{profile.displayName}</p>
                        <p className="mt-1 text-[14px]">{data.title}</p>
                    </div>
                </div>
                <p className="text-[26px] font-bold tracking-wide text-[#2e74b5]">INVOICE</p>
            </div>

            {/* From / bill to / invoice details */}
            <table className="mb-8">
                <tbody>
                    <tr>
                        <td className="w-[52%] text-[12px] font-bold" rowSpan={1}>{profile.address}</td>
                        <td className="w-[22%] text-center text-[12px]">DATE</td>
                        <td className="text-center text-[13px]">{formatDate(data.date)}</td>
                    </tr>
                    <tr>
                        <td rowSpan={4}>
                            <p className="mb-1 inline-block bg-[#d9d9d9] px-1 text-[13px] font-bold">BILL TO:</p>
                            <p className="text-[13px] font-semibold">{data.billToName}</p>
                            <p className="whitespace-pre-line text-[13px]">{data.billToAddress}</p>
                        </td>
                        <td className="text-center text-[12px]">INVOICE</td>
                        <td className="text-center text-[13px] font-semibold">{number}</td>
                    </tr>
                    <tr>
                        <td className="text-center text-[12px]">CUSTOMER ID</td>
                        <td className="text-center text-[13px]">{data.customerId}</td>
                    </tr>
                    <tr>
                        <td className="text-center text-[12px]">DUE DATE</td>
                        <td className="text-center text-[13px]">{formatDate(data.dueDate)}</td>
                    </tr>
                    <tr>
                        <td className="text-center text-[12px] font-bold">TIN NO</td>
                        <td className="text-center text-[13px]">{data.tin}</td>
                    </tr>
                </tbody>
            </table>

            {/* Items */}
            <table className="mb-8">
                <thead>
                    <tr className="text-[14px] font-bold">
                        <th className="w-[38%] text-center">DESCRIPTION</th>
                        <th className="text-center">QUANTITY</th>
                        <th className="text-center">RATE</th>
                        <th className="text-center">TOTAL AMOUNT IN {data.currencyLabel}</th>
                    </tr>
                </thead>
                <tbody className="text-[14px]">
                    {rows.map((item, i) => (
                        <tr key={i} className="h-[24px]">
                            <td>{item.description}</td>
                            <td>{item.quantity ? formatNumber(item.quantity) : ""}</td>
                            <td>{item.rate ? formatNumber(item.rate) : ""}</td>
                            <td>{lineTotal(item) ? formatNumber(lineTotal(item)) : ""}</td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan={3} className="text-right font-bold">TOTAL</td>
                        <td className="font-bold">{formatNumber(total)}</td>
                    </tr>
                </tbody>
            </table>

            {/* Payment details */}
            <table className="w-[60%]! text-[13px]">
                <tbody>
                    <tr><td className="w-[40%] text-[11px] font-bold uppercase">Account name</td><td>{data.accountName}</td></tr>
                    <tr><td className="text-[11px] font-bold uppercase">Account number</td><td>{data.accountNumber}</td></tr>
                    <tr><td className="text-[11px] font-bold uppercase">Bank</td><td>{data.bankName}</td></tr>
                </tbody>
            </table>

            {data.notes && <p className="mt-6 whitespace-pre-line text-[13px]">{data.notes}</p>}
        </div>
    );
}
