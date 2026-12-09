/* eslint-disable @next/next/no-img-element -- plain <img> keeps the paper preview identical to exports */
import type { CompanyProfile, DeliveryData } from "@/lib/admin/types";
import { companyMeta } from "@/lib/admin/defaults";
import { formatDate } from "@/lib/admin/format";

export default function DeliveryPreview({ data, profile }: { data: DeliveryData; profile: CompanyProfile }) {
    return (
        <div className="doc-paper" style={{ fontFamily: "'Times New Roman', Times, serif", fontSize: 15 }}>
            {/* Logo and company */}
            <div className="mb-6 flex flex-col items-center">
                <img src={companyMeta[data.company].logo} alt="" className="h-24 w-24 object-contain" />
                <p className="mt-2 text-[15px] font-bold">{profile.displayName}</p>
            </div>

            <h1 className="mb-8 text-center text-[17px] font-bold underline">DELIVERY NOTE</h1>

            <div className="mb-8 flex justify-between gap-8">
                <div className="space-y-4">
                    <p>Delivery Date: <span className="underline">{formatDate(data.date)}</span></p>
                    <p>Invoice No: {data.invoiceNumber}</p>
                </div>
                <div className="w-[38%] space-y-3 pt-10">
                    <p>Delivery To:</p>
                    <p className="font-bold underline">{data.deliveryToVessel}</p>
                    <p className="font-bold underline">{data.deliveryToLocation}</p>
                </div>
            </div>

            <p className="mb-3">{data.intro}</p>

            <table className="mb-8">
                <thead>
                    <tr className="text-[14px] font-bold">
                        <th className="w-[9%] text-center">S/NO</th>
                        <th className="w-[19%] text-center">VESSEL DETAILS</th>
                        <th className="w-[30%] text-center">PRODUCT DESCRIPTION</th>
                        <th className="w-[16%] text-center">QUANTITY</th>
                        <th className="text-center">COMMENTS</th>
                    </tr>
                </thead>
                <tbody>
                    {data.items.map((item, i) => (
                        <tr key={i}>
                            <td className="border-y-0! text-center font-bold">{i + 1}</td>
                            <td className="border-y-0!">{item.vessel}</td>
                            <td className="border-y-0!">{item.product}</td>
                            <td className="border-y-0!">{item.quantity}</td>
                            <td className="border-y-0! uppercase">{item.comments}</td>
                        </tr>
                    ))}
                    {/* Keep the table tall, like the paper form */}
                    <tr style={{ height: Math.max(80, 420 - data.items.length * 90) }}>
                        <td className="border-t-0!" /><td className="border-t-0!" /><td className="border-t-0!" /><td className="border-t-0!" /><td className="border-t-0!" />
                    </tr>
                </tbody>
            </table>

            <p className="mb-6">{data.signInstruction}</p>

            <div className="flex justify-between gap-8">
                <div className="w-1/2">
                    <p>Delivered by:</p>
                    <p className="mt-2 font-sans text-[15px] font-bold underline">{data.deliveredByName}</p>
                    {data.signature ? (
                        <img src={data.signature} alt="Signature" className="mt-2 h-16 max-w-[220px] object-contain object-left" />
                    ) : (
                        <div className="mt-12 w-56 border-b border-black" />
                    )}
                </div>
                <div className="w-[38%]">
                    <p>Received by:</p>
                    <p className="mt-2 min-h-[22px] font-sans font-bold underline">{data.receivedByName}</p>
                    <div className="mt-12 w-56 border-b border-black" />
                    <p className="mt-1 text-[12px]">Signature / Date</p>
                </div>
            </div>
        </div>
    );
}
