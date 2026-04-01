import Link from "next/link";
import Image from "next/image";
import { navigation, siteConfig } from "@/constants";

const Footer = () => {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Logo & Tagline */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-12 h-12">
                                <Image
                                    src="/assets/images/logo.png"
                                    alt="logo"
                                    width={48}
                                    height={48}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="font-semibold text-lg">{siteConfig.name}</span>
                        </div>
                        <p className="text-gray-300 text-sm">{siteConfig.tagline}</p>
                    </div>

                    {/* Contact */}
                    <div className="col-span-1">
                        <h4 className="font-semibold text-white mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-300 text-sm">
                            <li>{siteConfig.address}</li>
                            <li>{siteConfig.phone}</li>
                            <li>{siteConfig.email}</li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="col-span-1">
                        <h4 className="font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {navigation.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-300 hover:text-white transition-colors text-sm"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Hours */}
                    <div className="col-span-1">
                        <h4 className="font-semibold text-white mb-4">24/7 Support</h4>
                        <p className="text-gray-300 text-sm">
                            Our team is available around the clock to handle your maritime needs.
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
                    <p>© {siteConfig.year} {siteConfig.name} Ltd. All rights reserved.</p>
                    <p className="mt-1">RC: {siteConfig.registration}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;