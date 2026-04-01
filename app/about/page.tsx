// src/app/about/page.tsx
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Globe, Shield, Clock } from 'lucide-react'

const values = [
    {
        icon: Award,
        title: 'Excellence',
        description: 'Delivering superior maritime services with unwavering commitment to quality.',
    },
    {
        icon: Shield,
        title: 'Safety First',
        description: 'Prioritizing safety in every operation with rigorous standards and protocols.',
    },
    {
        icon: Globe,
        title: 'Global Standards',
        description: 'Operating with international best practices and industry certifications.',
    },
    {
        icon: Clock,
        title: 'Reliability',
        description: '24/7 operational support ensuring timely and efficient service delivery.',
    },
]

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-maritime-dark text-white">
                <div className="absolute inset-0 bg-[url('/images/about-hero.jpg')] bg-cover bg-center opacity-20" />
                <div className="relative container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <h1 className="mb-6">About Sheri4 Global Services</h1>
                        <p className="text-xl text-gray-300">
                            Your trusted partner for integrated maritime solutions in West Africa and beyond.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="mb-6">Our Mission</h2>
                            <p className="text-gray-600 text-lg mb-4">
                                To provide efficient, reliable, and innovative maritime services that support our clients' operational success and ensure regulatory compliance across West African waters.
                            </p>
                            <p className="text-gray-600 text-lg">
                                We are committed to excellence, safety, and operational efficiency in everything we do.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="mb-6">Our Vision</h2>
                            <p className="text-gray-600 text-lg">
                                To be the leading maritime service provider in West Africa, recognized for our technical expertise, operational excellence, and unwavering commitment to our clients' success.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="mb-4">Our Core Values</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Principles that guide our operations and relationships
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="text-center bg-white p-6 rounded-xl shadow-lg"
                            >
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <value.icon className="w-8 h-8 text-primary-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="mb-4">Leadership Team</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Experienced professionals driving maritime excellence
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: item * 0.1 }}
                                className="bg-white rounded-xl overflow-hidden shadow-lg text-center"
                            >
                                <div className="h-64 bg-gray-300 relative">
                                    <Image
                                        src={`/images/team-${item}.jpg`}
                                        alt="Team Member"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold mb-1">John Doe</h3>
                                    <p className="text-primary-600 mb-3">Managing Director</p>
                                    <p className="text-gray-600 text-sm">
                                        20+ years experience in maritime operations and logistics management.
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}