"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { navigation, siteConfig } from "@/constants";
import MobileNav from "./MobileNav";

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full bg-white z-50 transition-all duration-300 ${
                scrolled ? "bg-white shadow-md" : "bg-transparent"
            }`}
        >
            <div className="container-custom flex items-center justify-between py-4">
                {/* Logo */}
                <Link href="/" className="flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-12 h-12">
                            <Image
                                src="/assets/images/logo.png"
                                alt="logo"
                                width={48}
                                height={48}
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <span className="font-semibold text-lg text-gray-900 hidden sm:block">
            {siteConfig.name}
        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-gray-700 font-medium hover:text-primary transition-colors duration-200"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200 font-medium"
                    >
                        Request a Quote
                    </Link>
                </nav>

                {/* Mobile Navigation */}
                <MobileNav />
            </div>
        </header>
    );
};

export default Header;