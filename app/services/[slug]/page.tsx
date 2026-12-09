import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { services, serviceDetails, siteConfig, telHref } from "@/constants";
import PageHero from "@/components/shared/PageHero";
import ServiceIcon from "@/components/shared/ServiceIcon";
import CtaBand from "@/components/shared/CtaBand";

interface ServicePageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    const details = serviceDetails[slug as keyof typeof serviceDetails];
    if (!service || !details) return {};

    return {
        title: `${service.title} in Nigeria`,
        description: details.description,
        alternates: { canonical: `/services/${slug}` },
        openGraph: {
            title: details.title,
            description: details.description,
            images: [{ url: details.image, alt: service.title }],
        },
    };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    const details = serviceDetails[slug as keyof typeof serviceDetails];

    if (!service || !details) {
        notFound();
    }

    return (
        <>
            <PageHero
                eyebrow="Our Services"
                title={details.title}
                image={details.image}
                crumbs={[{ name: "Services", href: "/services" }, { name: service.title }]}
            />

            <section className="section-padding">
                <div className="container-custom grid grid-cols-1 gap-12 lg:grid-cols-3">
                    {/* Main content */}
                    <div className="lg:col-span-2">
                        <p className="text-xl leading-relaxed text-slate-700">{details.description}</p>

                        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg">
                            <Image
                                src={details.image}
                                alt={service.title}
                                fill
                                sizes="(min-width: 1024px) 66vw, 100vw"
                                className="object-cover"
                            />
                        </div>

                        <h2 className="heading-3 mt-14">What&apos;s included</h2>
                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                            {details.features.map((feature) => {
                                const [name, ...rest] = feature.split(":");
                                const text = rest.join(":").trim();
                                return (
                                    <div key={feature} className="rounded-lg border border-slate-200 p-6 transition-colors hover:border-primary/40">
                                        <div className="flex items-start gap-3">
                                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                                                <Check className="h-3.5 w-3.5 text-gold-dark" />
                                            </span>
                                            <div>
                                                <h3 className="font-semibold">{name}</h3>
                                                {text && <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                        <div className="overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-200">
                            <h3 className="bg-secondary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white">
                                All Services
                            </h3>
                            <ul>
                                {services.map((s) => {
                                    const active = s.slug === slug;
                                    return (
                                        <li key={s.id} className="border-b border-slate-200 last:border-b-0">
                                            <Link
                                                href={`/services/${s.slug}`}
                                                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${
                                                    active ? "bg-primary text-white" : "text-secondary hover:bg-white hover:text-primary"
                                                }`}
                                            >
                                                <ServiceIcon name={s.icon} className="h-5 w-5 shrink-0" />
                                                <span className="flex-1">{s.title}</span>
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="rounded-lg bg-secondary p-8 text-white">
                            <p className="eyebrow eyebrow-light mb-3">Need assistance?</p>
                            <h3 className="text-xl font-semibold text-white">Speak to our 24/7 operations desk</h3>
                            <div className="mt-6 space-y-3 text-sm">
                                {siteConfig.phones.map((phone) => (
                                    <a key={phone} href={telHref(phone)} className="flex items-center gap-3 text-white/80 hover:text-gold">
                                        <Phone className="h-4 w-4 text-gold" /> {phone}
                                    </a>
                                ))}
                                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 break-all text-white/80 hover:text-gold">
                                    <Mail className="h-4 w-4 shrink-0 text-gold" /> {siteConfig.email}
                                </a>
                            </div>
                            <Link href="/contact" className="btn btn-gold mt-8 w-full">
                                Request a Quote
                            </Link>
                        </div>
                    </aside>
                </div>
            </section>

            <CtaBand />
        </>
    );
}
