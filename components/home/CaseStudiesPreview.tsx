// src/components/home/CaseStudiesPreview.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
    {
        title: 'Complex Cargo Movement for Offshore Platform',
        category: 'Project Logistics',
        description: 'Successfully managed the transportation of oversized equipment for a major oil & gas company.',
        image: '/images/case-study-1.jpg',
        href: '/case-studies/offshore-platform-logistics',
    },
    {
        title: 'Emergency Bunkering Operations',
        category: 'Marine Fuels',
        description: '24-hour emergency fuel supply for a container vessel facing operational delays.',
        image: '/images/case-study-2.jpg',
        href: '/case-studies/emergency-bunkering',
    },
    {
        title: 'Full Agency Services for Fleet of 10 Vessels',
        category: 'Ship Agency',
        description: 'Comprehensive port agency support for a shipping line\'s West Africa operations.',
        image: '/images/case-study-3.jpg',
        href: '/case-studies/fleet-agency-services',
    },
]

export default function CaseStudiesPreview() {
    return (
        <section className="section-padding">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="mb-4">Success Stories</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Real-world solutions delivering results for our clients
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={study.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group bg-white rounded-xl overflow-hidden shadow-lg card-hover"
                        >
                            <div className="relative h-48 bg-gray-300">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                                <div className="absolute bottom-4 left-4 z-20">
                  <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm">
                    {study.category}
                  </span>
                                </div>
                                <Image
                                    src={study.image}
                                    alt={study.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-600 transition-colors">
                                    {study.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{study.description}</p>
                                <Link
                                    href={study.href}
                                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
                                >
                                    Read Case Study
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/case-studies" className="btn-secondary inline-flex items-center">
                        View All Case Studies
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}