import Link from "next/link";
import Image from "next/image";
import { valueProps, featuredServices } from "@/constants";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20 bg-cover bg-center bg-no-repeat"
                     style={{
                         backgroundImage: "url('/assets/images/hero-ship.jpg')",
                         backgroundColor: "rgba(0, 0, 0, 0.5)",
                         backgroundBlendMode: "overlay"
                     }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 container-custom py-16 md:py-24">
                    <div className="max-w-3xl">
                        <h1 className="heading-1 text-white mb-6">
                            Your Integrated Maritime Services Partner
                        </h1>
                        <p className="text-lg text-white/90 mb-8">
                            Providing End-to-End Solutions, From Port Husbandry to Technical Supplies and Global Logistics.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/services"
                                className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-center font-medium"
                            >
                                Explore Our Services
                            </Link>
                            <Link
                                href="/contact"
                                className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-primary transition-colors text-center font-medium"
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Props Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <h2 className="heading-2 text-center mb-12">Why Sheri4GlobalService?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {valueProps.map((prop, index) => (
                            <div key={index} className="text-center p-6">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-primary">{index + 1}</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{prop.title}</h3>
                                <p className="text-gray-600">{prop.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Services Preview */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <h2 className="heading-2 text-center mb-12">Our Core Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredServices.map((service, index) => (
                            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={`/assets/images/${service.link.split('/').pop()}.jpg`}
                                        alt={service.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold mb-3 text-primary">{service.title}</h3>
                                    <p className="text-gray-600 mb-4">{service.description}</p>
                                    <Link
                                        href={service.link}
                                        className="text-primary font-medium hover:underline inline-flex items-center gap-1"
                                    >
                                        Learn More →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Company Intro */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="heading-2 mb-6">A Commitment to Maritime Excellence</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Sheri4GlobalService is a leading provider of comprehensive maritime solutions.
                            We possess deep local knowledge combined with a global perspective, enabling us
                            to deliver seamless support for ship owners, charterers, and cargo interests
                            across the West African region.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-primary py-16">
                <div className="container-custom text-center">
                    <h2 className="heading-3 text-white mb-4">Urgent Requirement?</h2>
                    <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                        Our team is ready 24/7 to handle your critical inquiries.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-medium"
                    >
                        Contact Us Now
                    </Link>
                </div>
            </section>
        </>
    );
}