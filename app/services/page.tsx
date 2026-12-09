import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/constants";
import PageHero from "@/components/shared/PageHero";
import ServiceIcon from "@/components/shared/ServiceIcon";
import CtaBand from "@/components/shared/CtaBand";

export const metadata: Metadata = {
    title: "Maritime Services",
    description:
        "Ship agency & husbandry, PPE & technical supply, marine fuel (VLSFO, MGO, HFO) and maritime consultancy & survey services across Nigerian ports.",
    alternates: { canonical: "/services" },
};

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="Our Services"
                title="Comprehensive Maritime Solutions"
                description="An integrated suite of services designed to meet the diverse and technical demands of modern maritime operations."
                image="/assets/images/ship-agency.jpg"
                crumbs={[{ name: "Services" }]}
            />

            <section className="section-padding">
                <div className="container-custom space-y-20 md:space-y-28">
                    {services.map((service, i) => (
                        <article
                            key={service.id}
                            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
                        >
                            <div className={`relative aspect-[4/3] overflow-hidden rounded-lg ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                                <Image
                                    src={`/assets/images/${service.slug}.jpg`}
                                    alt={service.title}
                                    fill
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-500 hover:scale-105"
                                />
                                <span className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-md bg-gold text-secondary shadow-lg">
                                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                                </span>
                            </div>
                            <div>
                                <p className="eyebrow mb-4">Service 0{i + 1}</p>
                                <h2 className="heading-3">{service.title}</h2>
                                <p className="mt-4 text-lg leading-relaxed text-slate-600">{service.description}</p>
                                <ul className="mt-6 space-y-3">
                                    {service.highlights.map((h) => (
                                        <li key={h} className="flex items-center gap-3 font-medium text-secondary">
                                            <Check className="h-5 w-5 text-gold-dark" /> {h}
                                        </li>
                                    ))}
                                </ul>
                                <Link href={`/services/${service.slug}`} className="btn btn-primary mt-8">
                                    View Service Details <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <CtaBand />
        </>
    );
}
