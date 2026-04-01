// src/components/home/ServicesOverview.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
    Ship,
    Fuel,
    Package,
    HardHat,
    Users,
    Briefcase,
    ArrowRight
} from 'lucide-react'

const services = [
    {
        icon: Ship,
        title: 'Ship Agency & Husbandry',
        description: 'Comprehensive port agency services including clearance, crew change, and logistics support.',
        href: '/services/ship-agency',
    },
    {
        icon: Fuel,
        title: 'Marine Fuel & Bunkering',
        description: 'ISO-compliant marine fuel supply including MGO, HFO, and VLSFO with quality testing.',
        href: '/services/marine-fuels',
    },
    {
        icon: Package,
        title: 'Customs Clearance',
        description: 'Expert customs brokerage, duty assessment, and multi-modal freight forwarding.',
        href: '/services/customs-clearance',
    },
    {
        icon: HardHat,
        title: 'Technical Supply',
        description: 'SOLAS-compliant PPE, safety equipment, and maritime technical supplies.',
        href: '/services/technical-supply',
    },
    {
        icon: Users,
        title: 'Crew Manning',
        description: 'Qualified crew recruitment, visa processing, and payroll management.',
        href: '/services/crewing',
    },
    {
        icon: Briefcase,
        title: 'Maritime Consultancy',
        description: 'Risk assessment, compliance auditing, marine surveying, and project management.',
        href: '/services/consultancy',
    },
]

export default function ServicesOverview() {
    return (
        <section className="section-padding bg-white">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="mb-4">Comprehensive Maritime Services</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Delivering integrated maritime solutions tailored to your operational needs
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group bg-gray-50 rounded-xl p-6 card-hover cursor-pointer"
                        >
                            <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                                <service.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <Link
                                href={service.href}
                                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
                            >
                                Learn More
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/services" className="btn-primary inline-flex items-center">
                        View All Services
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}