import Image from "next/image";
import { coreValues } from "@/constants";

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-accent pt-32 pb-16">
                <div className="container-custom text-center">
                    <h1 className="heading-1 text-primary mb-4">About Sheri4GlobalService</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Over a Decade of Seamless Maritime Support
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="section-padding relative bg-cover bg-center bg-no-repeat"
                     style={{
                         backgroundImage: "url('/assets/images/about-ship.jpg')",
                         backgroundColor: "rgba(0, 0, 0, 0.6)",
                         backgroundBlendMode: "overlay"
                     }}
            >
                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="text-white">
                            <h2 className="heading-3 text-white mb-6">Over a Decade of Seamless Support</h2>
                            <p className="text-white/90 leading-relaxed mb-4">
                                Since our founding, Sheri4GlobalService has grown from a specialized port agency
                                into a full-service maritime solutions firm. Our success is built on a simple
                                philosophy: understanding the critical nature of time and safety in the maritime industry.
                            </p>
                            <p className="text-white/90 leading-relaxed">
                                We integrate essential port husbandry with technical expertise and logistical efficiency,
                                ensuring your vessels and cargo move without delay.
                            </p>
                        </div>
                        <div className="hidden lg:block">
                            {/* Empty div to maintain grid layout - content is now on the left */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <h2 className="heading-2 text-center mb-12">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coreValues.map((value, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                <h3 className="text-xl font-semibold text-primary mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-accent rounded-xl p-8">
                            <h3 className="text-2xl font-semibold text-primary mb-4">Our Mission</h3>
                            <p className="text-gray-700 leading-relaxed">
                                To deliver exceptional maritime solutions that ensure the safety, efficiency,
                                and success of our clients' operations through unwavering commitment to excellence.
                            </p>
                        </div>
                        <div className="bg-accent rounded-xl p-8">
                            <h3 className="text-2xl font-semibold text-primary mb-4">Our Vision</h3>
                            <p className="text-gray-700 leading-relaxed">
                                To be the preferred maritime partner in West Africa, recognized for our technical
                                expertise, operational excellence, and commitment to safety and sustainability.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}