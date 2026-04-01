
// src/app/services/marine-fuels/page.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, Droplet, Gauge, Shield, Truck, Beaker } from 'lucide-react'

export default function MarineFuelsPage() {
    return (
        <>
            <section className="relative pt-32 pb-20 bg-maritime-dark text-white">
                <div className="absolute inset-0 bg-[url('/images/marine-fuels-hero.jpg')] bg-cover bg-center opacity-20" />
                <div className="relative container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <h1 className="mb-6">Marine Fuel & Bunkering Services</h1>
                        <p className="text-xl text-gray-300 mb-8">
                            ISO-compliant marine fuel supply ensuring optimal vessel performance and environmental compliance.
                        </p>
                        <Link href="/contact" className="btn-primary inline-block">
                            Request Fuel Supply
                        </Link>
                    </motion.div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="mb-6">Reliable Marine Fuel Solutions</h2>
                            <p className="text-gray-600 mb-4">
                                Sheri4 Global Services provides high-quality marine fuels including MGO, HFO, and VLSFO,
                                delivered with precision and efficiency to vessels across West African ports.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    'Marine Gas Oil (MGO)',
                                    'Heavy Fuel Oil (HFO)',
                                    'Very Low Sulfur Fuel Oil (VLSFO)',
                                    'Quality testing coordination',
                                    'Barge and pipeline delivery options',
                                ].map((item) => (
                                    <li key={item} className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-primary-600" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 rounded-xl p-8"
                        >
                            <h3 className="text-xl font-semibold mb-4">Quality Guaranteed</h3>
                            <p className="text-gray-600 mb-4">
                                All our fuel supplies comply with ISO 8217 standards and international environmental regulations.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-white rounded-lg">
                                    <Droplet className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                                    <div className="font-semibold">ISO 8217</div>
                                    <div className="text-xs text-gray-500">Certified Fuel</div>
                                </div>
                                <div className="text-center p-3 bg-white rounded-lg">
                                    <Beaker className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                                    <div className="font-semibold">Quality Testing</div>
                                    <div className="text-xs text-gray-500">Independent Analysis</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    )
}