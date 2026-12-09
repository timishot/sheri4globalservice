import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig, telHref } from "@/constants";

interface CtaBandProps {
    title?: string;
    description?: string;
}

export default function CtaBand({
    title = "Vessel arriving soon? Let's plan the port call.",
    description = "Send us your vessel particulars and ETA. Our operations desk is available 24/7 and will come back to you with a proforma DA quickly.",
}: CtaBandProps) {
    return (
        <section className="relative overflow-hidden bg-primary">
            <div
                aria-hidden
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 22px)",
                }}
            />
            <div className="container-custom relative flex flex-col items-start gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                    <h2 className="heading-3 text-white">{title}</h2>
                    <p className="mt-3 text-white/80">{description}</p>
                </div>
                <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
                    <Link href="/contact" className="btn btn-gold">
                        Request a Quote <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a href={telHref(siteConfig.phones[0])} className="btn btn-outline-light">
                        <Phone className="h-4 w-4" /> {siteConfig.phones[0]}
                    </a>
                </div>
            </div>
        </section>
    );
}
