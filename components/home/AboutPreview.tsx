
// src/components/home/AboutPreview.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Award, Globe, Shield, Clock } from 'lucide-react'

const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Vessels Served' },
    { value: '50+', label: 'Expert Team' },
    { value: '24/7', label: 'Support Available' },
]

export default function AboutPreview() {
    return (
        <section className="section-padding bg-gray-50">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="mb-6">About Sheri4 Global Services</h2>
                        <p className="text-gray-600 mb-4">
                            Sheri4 Global Services is a leading maritime logistics and consultancy firm,
                            specializing in integrated solutions for the shipping and offshore industries
                            across West Africa.
                        </p>
                        <p className="text-gray-600 mb-6">
                            Our mission is to provide efficient, reliable, and innovative maritime services
                            that support our clients' operational success and ensure regulatory compliance.
                            We are committed to excellence, safety, and operational efficiency.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            {stats.map((stat, index) => (
                                <div key={stat.label} className="bg-white p-4 rounded-lg shadow-sm">
                                    <div className="text-2xl font-bold text-primary-600">{stat.value}</div>
                                    <div className="text-sm text-gray-600">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <Link href="/about" className="btn-primary inline-block">
                            Learn More About Us
                        </Link>
                    </motion.div>

                    {/* Right Column - Values */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {[
                            { icon: Award, title: 'Excellence', description: 'Superior service quality' },
                            { icon: Shield, title: 'Safety First', description: 'Rigorous safety protocols' },
                            { icon: Globe, title: 'Global Standards', description: 'International best practices' },
                            { icon: Clock, title: 'Reliability', description: '24/7 operational support' },
                        ].map((value, index) => (
                            <div key={value.title} className="bg-white p-6 rounded-xl shadow-lg text-center">
                                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <value.icon className="w-6 h-6 text-primary-600" />
                                </div>
                                <h3 className="font-semibold mb-2">{value.title}</h3>
                                <p className="text-sm text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}