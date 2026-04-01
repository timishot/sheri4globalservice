// src/components/home/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Video/Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-maritime-dark/90 to-maritime-dark/70 z-10" />
                <img
                    src="/images/hero-bg.jpg"
                    alt="Maritime Operations"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 container-custom text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="mb-6">
                        Your Integrated Maritime Services Partner in West Africa
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200">
                        Delivering excellence in ship agency, marine fuels, customs clearance, and maritime consultancy with unwavering commitment to safety and efficiency.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact" className="btn-primary inline-flex items-center justify-center group">
                            Request a Quote
                            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link href="/services" className="btn-secondary inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20">
                            Explore Services
                        </Link>
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/20"
                >
                    <div>
                        <div className="text-3xl md:text-4xl font-bold text-primary-500">10+</div>
                        <div className="text-sm text-gray-300">Years Experience</div>
                    </div>
                    <div>
                        <div className="text-3xl md:text-4xl font-bold text-primary-500">500+</div>
                        <div className="text-sm text-gray-300">Vessels Served</div>
                    </div>
                    <div>
                        <div className="text-3xl md:text-4xl font-bold text-primary-500">50+</div>
                        <div className="text-sm text-gray-300">Expert Team</div>
                    </div>
                    <div>
                        <div className="text-3xl md:text-4xl font-bold text-primary-500">24/7</div>
                        <div className="text-sm text-gray-300">Support Available</div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
            >
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <div className="w-1 h-2 bg-white rounded-full mt-2 animate-bounce" />
                </div>
            </motion.div>
        </section>
    )
}