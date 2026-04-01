import Link from "next/link";
import Image from "next/image";
import { services } from "@/constants";

export default function ServicesPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-accent pt-32 pb-16">
                <div className="container-custom text-center">
                    <h1 className="heading-1 text-primary mb-4">Comprehensive Maritime Solutions</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Sheri4GlobalService provides an integrated suite of services, designed to meet the diverse
                        and technical demands of modern maritime operations.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                <div className="relative h-48 bg-gray-200">
                                    <Image
                                        src={`/assets/images/${service.slug}.jpg`}
                                        alt={service.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                                    <p className="text-gray-600 mb-4">{service.description}</p>
                                    <span className="text-primary font-medium group-hover:underline">
                    Learn More →
                  </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}