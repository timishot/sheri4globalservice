// src/components/home/ContactCTA.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ContactCTA() {
    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-600">
                <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="relative container-custom text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-white mb-4">Ready to Partner with Sheri4?</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Let us handle your maritime logistics needs with expertise and dedication
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-block">
                            Get in Touch
                        </Link>
                        <Link href="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 inline-block">
                            Learn About Us
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}