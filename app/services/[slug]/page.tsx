import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { services, serviceDetails } from "@/constants";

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

export default async function ServiceDetailPage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    const details = serviceDetails[slug as keyof typeof serviceDetails];

    if (!service || !details) {
        notFound();
    }

    return (
        <>
            {/* Hero Section */}
            <section className="bg-accent pt-32 pb-16">
                <div className="container-custom">
                    <Link href="/services" className="text-primary hover:underline mb-4 inline-block">
                        ← Back to Services
                    </Link>
                    <h1 className="heading-1 text-primary mb-4">{details.title}</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        {details.description}
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="heading-3 mb-6">Key Services</h2>
                            <ul className="space-y-4">
                                {details.features.map((feature, index) => (
                                    <li key={index} className="flex gap-3">
                                        <span className="text-primary font-bold">•</span>
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative h-[400px] rounded-2xl overflow-hidden">
                            <Image
                                src={details.image}
                                alt={service.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-50 py-16">
                <div className="container-custom text-center">
                    <h2 className="heading-3 mb-4">Need Our Services?</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Contact us today to discuss how we can support your maritime operations.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium"
                    >
                        Request a Quote
                    </Link>
                </div>
            </section>
        </>
    );
}