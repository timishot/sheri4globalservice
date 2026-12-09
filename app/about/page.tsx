import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, Eye, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { coreValues, stats } from "@/constants";
import PageHero from "@/components/shared/PageHero";
import CtaBand from "@/components/shared/CtaBand";

const valueIcons = [Award, Compass, Lightbulb, ShieldCheck];

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Over a decade of ship agency and maritime support in Nigeria. Learn about Rotak Global Logistics' mission, vision and commitment to integrity, precision and HSE.",
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="About Us"
                title="Over a Decade of Seamless Maritime Support"
                description="From a specialized port agency to a full-service maritime solutions firm, built on understanding the critical nature of time and safety at sea."
                image="/assets/images/about-ship.jpg"
                crumbs={[{ name: "About Us" }]}
            />

            {/* Story */}
            <section className="section-padding">
                <div className="container-custom grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow mb-4">Our story</p>
                        <h2 className="heading-2">Local expertise. Global standards.</h2>
                        <p className="mt-6 leading-relaxed text-slate-600">
                            Since our founding, Rotak Global Logistics has grown from a specialized port agency
                            into a full-service maritime solutions firm. Our success is built on a simple
                            philosophy: understanding the critical nature of time and safety in the maritime industry.
                        </p>
                        <p className="mt-4 leading-relaxed text-slate-600">
                            We integrate essential port husbandry with technical expertise and logistical efficiency,
                            ensuring your vessels and cargo move without delay.
                        </p>
                        <dl className="mt-10 grid grid-cols-2 gap-6">
                            {stats.slice(0, 2).map((stat) => (
                                <div key={stat.label} className="border-l-4 border-gold pl-4">
                                    <dt className="text-sm text-slate-500">{stat.label}</dt>
                                    <dd className="text-3xl font-bold text-primary">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-lg">
                            <Image src="/assets/images/ship-agency.jpg" alt="Ship agency operations" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                        </div>
                        <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                            <Image src="/assets/images/consultancy-survey.jpg" alt="Marine survey" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="bg-secondary section-padding">
                <div className="container-custom grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-10">
                        <Target className="h-10 w-10 text-gold" />
                        <h3 className="mt-6 text-2xl font-semibold text-white">Our Mission</h3>
                        <p className="mt-4 leading-relaxed text-white/70">
                            To deliver exceptional maritime solutions that ensure the safety, efficiency,
                            and success of our clients&apos; operations through unwavering commitment to excellence.
                        </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-10">
                        <Eye className="h-10 w-10 text-gold" />
                        <h3 className="mt-6 text-2xl font-semibold text-white">Our Vision</h3>
                        <p className="mt-4 leading-relaxed text-white/70">
                            To be the preferred maritime partner in West Africa, recognized for our technical
                            expertise, operational excellence, and commitment to safety and sustainability.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core values */}
            <section className="section-padding bg-slate-50">
                <div className="container-custom">
                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <p className="eyebrow mb-4">What drives us</p>
                        <h2 className="heading-2">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {coreValues.map((value, i) => {
                            const Icon = valueIcons[i];
                            return (
                                <div key={value.title} className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200/70 transition-shadow hover:shadow-lg">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                                        <Icon className="h-6 w-6" />
                                    </span>
                                    <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaBand />
        </>
    );
}
