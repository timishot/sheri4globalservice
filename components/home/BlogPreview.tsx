// src/components/home/BlogPreview.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, ArrowRight } from 'lucide-react'

const blogPosts = [
    {
        title: 'Understanding ISPS Code Compliance in Nigerian Ports',
        excerpt: 'A comprehensive guide to International Ship and Port Facility Security requirements for vessels calling Nigerian ports.',
        date: 'March 15, 2024',
        author: 'Maritime Expert',
        category: 'Regulations',
        image: '/images/blog-1.jpg',
        href: '/blog/isps-code-compliance-nigeria',
    },
    {
        title: 'The Future of Marine Fuels: VLSFO vs LNG',
        excerpt: 'Exploring the transition to cleaner marine fuels and what it means for vessel operators in West Africa.',
        date: 'March 10, 2024',
        author: 'Fuel Specialist',
        category: 'Industry Trends',
        image: '/images/blog-2.jpg',
        href: '/blog/future-marine-fuels',
    },
    {
        title: 'Top 5 Safety Equipment Every Vessel Must Have',
        excerpt: 'Essential PPE and safety gear requirements for maritime operations under SOLAS regulations.',
        date: 'March 5, 2024',
        author: 'Safety Officer',
        category: 'Safety',
        image: '/images/blog-3.jpg',
        href: '/blog/essential-safety-equipment',
    },
]

export default function BlogPreview() {
    return (
        <section className="section-padding bg-gray-50">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="mb-4">Latest Insights</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Expert perspectives on maritime industry trends and best practices
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.article
                            key={post.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-xl overflow-hidden shadow-lg card-hover"
                        >
                            <div className="relative h-48 bg-gray-300">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs">
                    {post.category}
                  </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-1" />
                                        <span>{post.date}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <User className="w-4 h-4 mr-1" />
                                        <span>{post.author}</span>
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-600 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                                <Link
                                    href={post.href}
                                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
                                >
                                    Read More
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/blog" className="btn-secondary inline-flex items-center">
                        View All Articles
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}