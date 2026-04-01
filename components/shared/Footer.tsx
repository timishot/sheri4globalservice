// src/components/layout/Footer.tsx
import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'

const footerLinks = {
    Services: [
        { name: 'Ship Agency', href: '/services/ship-agency' },
        { name: 'Marine Fuels', href: '/services/marine-fuels' },
        { name: 'Customs Clearance', href: '/services/customs-clearance' },
        { name: 'Technical Supply', href: '/services/technical-supply' },
        { name: 'Consultancy', href: '/services/consultancy' },
    ],
    Company: [
        { name: 'About Us', href: '/about' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Blog', href: '/blog' },
        { name: 'Careers', href: '/careers' },
    ],
    Legal: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
    ],
}

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-maritime-dark text-white">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="relative w-10 h-10">
                                <div className="absolute inset-0 bg-primary-600 rounded-lg transform rotate-45"></div>
                                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">S</span>
                            </div>
                            <span className="font-display font-bold text-xl">Sheri4 Global</span>
                        </div>
                        <p className="text-gray-300 text-sm mb-4">
                            Premier maritime logistics and consultancy firm providing integrated solutions for the shipping and offshore industries in West Africa.
                        </p>
                        {/*<div className="flex space-x-4">*/}
                        {/*    <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">*/}
                        {/*        <Linkedin className="w-5 h-5" />*/}
                        {/*    </a>*/}
                        {/*    <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">*/}
                        {/*        <Twit className="w-5 h-5" />*/}
                        {/*    </a>*/}
                        {/*    <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">*/}
                        {/*        <Facebook className="w-5 h-5" />*/}
                        {/*    </a>*/}
                        {/*</div>*/}
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display font-semibold text-lg mb-4">Services</h3>
                        <ul className="space-y-2">
                            {footerLinks.Services.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-gray-300 hover:text-primary-500 transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display font-semibold text-lg mb-4">Company</h3>
                        <ul className="space-y-2">
                            {footerLinks.Company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-gray-300 hover:text-primary-500 transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-display font-semibold text-lg mb-4">Contact Us</h3>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" />
                                <p className="text-gray-300 text-sm">
                                    Lagos Office: 123 Marina Road,<br />
                                    Lagos Island, Lagos, Nigeria
                                </p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                <a href="tel:+2341234567890" className="text-gray-300 hover:text-primary-500 text-sm">
                                    +234 123 456 7890
                                </a>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                <a href="mailto:info@sheri4.com" className="text-gray-300 hover:text-primary-500 text-sm">
                                    info@sheri4.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {currentYear} Sheri4 Global Services. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}