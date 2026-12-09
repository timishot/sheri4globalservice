import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Anchor, ArrowRight, Check, Clock, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { industries, ports, processSteps, services, stats, valueProps } from "@/constants";
import ServiceIcon from "@/components/shared/ServiceIcon";
import CtaBand from "@/components/shared/CtaBand";

const valueIcons = [Clock, Wrench, ShieldCheck];

export const metadata: Metadata = {
    alternates: { canonical: "/" },
};

export default function Home() {
    return (
        <>
            {/* Hero */}
            <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-secondary pt-32 pb-40">
                <Image
                    src="/assets/images/hero-ship.jpg"
                    alt="Vessel at sea"
                    fill
                    preload
                    sizes="100vw"
                    className="-z-10 object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/95 via-secondary/80 to-secondary/30" />
                <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-900/80 to-transparent" />

                <div className="container-custom">
                    <div className="max-w-3xl">
                        <p className="eyebrow eyebrow-light mb-6">Ship Agency · Marine Supply · Bunkering</p>
                        <h1 className="heading-1 text-white">
                            Your trusted agent in <span className="text-gold">Nigerian ports</span>, around the clock.
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
                            End-to-end maritime solutions, from port husbandry to technical supplies and
                            marine fuel, so your vessels turn around safely and on schedule.
                        </p>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <Link href="/contact" className="btn btn-gold">
                                Request a Quote <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/services" className="btn btn-outline-light">
                                Explore Our Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats strip overlapping the hero */}
            <section className="relative z-10 -mt-20">
                <div className="container-custom">
                    <div className="grid grid-cols-2 overflow-hidden rounded-lg bg-white shadow-2xl shadow-secondary/15 lg:grid-cols-4">
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`border-slate-100 p-6 md:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
                            >
                                <p className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</p>
                                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="section-padding">
                <div className="container-custom grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[4/3] lg:aspect-[4/5]">
                            <Image
                                src="/assets/images/about-ship.jpg"
                                alt="Ship alongside berth"
                                fill
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 right-4 flex items-center gap-4 rounded-lg bg-secondary p-5 text-white shadow-xl sm:right-[-1.5rem]">
                            <Anchor className="h-10 w-10 text-gold" />
                            <div>
                                <p className="text-2xl font-bold">10+ years</p>
                                <p className="text-sm text-white/70">supporting vessels in West Africa</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="eyebrow mb-4">Who we are</p>
                        <h2 className="heading-2">A single partner for every port call.</h2>
                        <p className="mt-6 text-lg leading-relaxed text-slate-600">
                            Rotak Global Logistics combines deep local knowledge with a global perspective,
                            delivering seamless support for ship owners, charterers and cargo interests
                            across the West African region.
                        </p>
                        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {[
                                "Boarding teams on the ground",
                                "Transparent PDA & FDA",
                                "Direct liaison with authorities",
                                "HSE-first operations",
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3 font-medium text-secondary">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                                        <Check className="h-3.5 w-3.5 text-gold-dark" />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/about" className="btn btn-outline-dark mt-10">
                            About Our Company <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section-padding bg-slate-50">
                <div className="container-custom">
                    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div className="max-w-2xl">
                            <p className="eyebrow mb-4">What we do</p>
                            <h2 className="heading-2">Integrated maritime services</h2>
                        </div>
                        <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
                            View all services <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {services.map((service, i) => (
                            <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                className="group relative flex flex-col overflow-hidden rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:shadow-xl"
                            >
                                <span className="absolute right-6 top-6 text-5xl font-bold text-slate-100 transition-colors group-hover:text-white/10">
                                    0{i + 1}
                                </span>
                                <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-gold group-hover:text-secondary">
                                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                                </span>
                                <h3 className="text-xl font-semibold transition-colors group-hover:text-white">{service.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-white/70">
                                    {service.description}
                                </p>
                                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-6 text-sm transition-colors group-hover:border-white/10">
                                    {service.highlights.map((h) => (
                                        <li key={h} className="flex items-center gap-2 text-slate-700 group-hover:text-white/80">
                                            <Check className="h-4 w-4 text-gold-dark group-hover:text-gold" /> {h}
                                        </li>
                                    ))}
                                </ul>
                                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-primary group-hover:text-gold">
                                    Learn more <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <p className="eyebrow mb-4">How we work</p>
                        <h2 className="heading-2">From first inquiry to final DA</h2>
                        <p className="mt-4 text-slate-600">
                            A clear, accountable process so owners and charterers always know where their port call stands.
                        </p>
                    </div>
                    <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                        <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-slate-200 lg:block" />
                        {processSteps.map((step, i) => (
                            <li key={step.title} className="relative">
                                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-secondary text-lg font-bold text-gold ring-1 ring-slate-200">
                                    {i + 1}
                                </span>
                                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Why us */}
            <section className="relative isolate overflow-hidden bg-secondary section-padding">
                <Image
                    src="/assets/images/marine-fuel.jpg"
                    alt=""
                    fill
                    sizes="100vw"
                    className="-z-10 object-cover opacity-15"
                />
                <div className="container-custom grid grid-cols-1 gap-14 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <p className="eyebrow eyebrow-light mb-4">Why Rotak Global Logistics</p>
                        <h2 className="heading-2 text-white">Reliable on the quay. Responsive on the phone.</h2>
                        <p className="mt-6 leading-relaxed text-white/70">
                            Time and safety are critical in shipping. We combine operational discipline with
                            technical know-how so nothing delays your vessel or cargo.
                        </p>
                        <Link href="/contact" className="btn btn-gold mt-10">
                            Talk to Operations <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
                        {valueProps.map((prop, i) => {
                            const Icon = valueIcons[i];
                            return (
                                <div key={prop.title} className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:flex-row lg:items-center">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gold text-secondary">
                                        <Icon className="h-6 w-6" />
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{prop.title}</h3>
                                        <p className="mt-1 text-sm text-white/70">{prop.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Coverage & industries */}
            <section className="section-padding">
                <div className="container-custom grid grid-cols-1 gap-14 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow mb-4">Port coverage</p>
                        <h2 className="heading-3">Where we attend vessels</h2>
                        <p className="mt-4 text-slate-600">
                            Headquartered in Port Harcourt, with coverage across Nigeria&apos;s key commercial and oil & gas ports.
                        </p>
                        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {ports.map((port) => (
                                <li key={port} className="flex items-center gap-3 rounded-md border border-slate-200 px-4 py-3 font-medium text-secondary">
                                    <MapPin className="h-4 w-4 text-primary" /> {port}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="eyebrow mb-4">Industries we serve</p>
                        <h2 className="heading-3">Trusted across the maritime value chain</h2>
                        <p className="mt-4 text-slate-600">
                            Tailored support for every type of vessel and principal calling at our ports.
                        </p>
                        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {industries.map((industry) => (
                                <li key={industry} className="flex items-center gap-3 rounded-md bg-accent px-4 py-3 font-medium text-secondary">
                                    <Check className="h-4 w-4 text-primary" /> {industry}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <CtaBand />
        </>
    );
}
