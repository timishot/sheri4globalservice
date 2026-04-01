// src/app/services/ship-agency/page.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, Clock, Users, Fuel, Truck, Package } from 'lucide-react'

const subServices = [
    {
        icon: CheckCircle,
        title: 'Port Clearance',
        description: 'Complete documentation and regulatory compliance for vessel entry and departure.',
    },
    {
        icon: Clock,
        title: 'Crew Change Logistics',
        description: 'Seamless crew transfers including visa processing and travel arrangements.',
    },
    {
        icon: Users,
        title: 'Cash to Master',
        description: 'Secure and timely provision of funds for operational expenses.',
    },
    {
        icon: Fuel,
        title: 'Bunkering Support',
        description: 'Coordination of fuel supply with quality testing and documentation.',
    },
    {
        icon: Truck,
        title: 'Stores & Spares Supply',
        description: 'Delivery of essential supplies and spare parts to vessels.',
    },
    {
        icon: Package,
        title: 'Dry-docking Assistance',
        description: 'Comprehensive support during vessel maintenance and repair periods.',
    },
]

export default function ShipAgencyPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-maritime-dark text-white">
                <div className="absolute inset-0 bg-[url('/images/ship-agency-hero.jpg')] bg-cover bg-center opacity-20" />
                <div className="relative container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <h1 className="mb-6">Ship Agency & Husbandry Services</h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Comprehensive port agency services ensuring smooth vessel operations and regulatory compliance.
                        </p>
                        <Link href="/contact" className="btn-primary inline-block">
                            Request Agency Services
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Overview */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="mb-6">Your Trusted Port Partner in West Africa</h2>
                            <p className="text-gray-600 mb-4">
                                Sheri4 Global Services provides comprehensive ship agency and husbandry services, ensuring your vessel's port call is executed with precision and efficiency. Our experienced team manages all aspects of port operations, allowing you to focus on your core business.
                            </p>
                            <p className="text-gray-600 mb-6">
                                With deep local knowledge and global standards, we guarantee smooth operations, regulatory compliance, and cost-effective solutions for every port call in West Africa.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-primary-600">24/7</div>
                                    <div className="text-sm text-gray-600">Support Available</div>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-primary-600">2-4 hrs</div>
                                    <div className="text-sm text-gray-600">Average Response</div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-gray-100 rounded-xl h-96 relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent rounded-xl" />
                            {/* Add image here */}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Sub-services */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="mb-4">Our Agency Services</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Comprehensive support for every aspect of your port call
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {subServices.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="bg-white rounded-xl p-6 shadow-lg"
                            >
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                                    <service.icon className="w-6 h-6 text-primary-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                                <p className="text-gray-600">{service.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="order-2 lg:order-1"
                        >
                            <h2 className="mb-6">Why Choose Sheri4 for Ship Agency?</h2>
                            <ul className="space-y-4">
                                <li className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                    <span>Deep local knowledge of West African ports and regulations</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                    <span>24/7 operational support for urgent requirements</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                    <span>Experienced team with international maritime background</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                    <span>Competitive rates without compromising service quality</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                    <span>Strong relationships with port authorities and service providers</span>
                                </li>
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="order-1 lg:order-2"
                        >
                            <div className="bg-primary-600 text-white rounded-xl p-8">
                                <h3 className="text-2xl font-semibold mb-4">Need Agency Support?</h3>
                                <p className="mb-6">
                                    Contact our operations team for immediate assistance with your vessel's port call.
                                </p>
                                <Link href="/contact" className="inline-block bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
                                    Get in Touch
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    )
}