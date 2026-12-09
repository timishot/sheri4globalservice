"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { navigation, siteConfig, telHref } from "@/constants";
import MobileNav from "./MobileNav";

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <header className="fixed top-0 z-50 w-full">
            {/* Utility bar */}
            <div
                className={`hidden overflow-hidden bg-navy-900 text-white/80 transition-all duration-300 lg:block ${
                    scrolled ? "max-h-0" : "max-h-12"
                }`}
            >
                <div className="container-custom flex items-center justify-between py-2.5 text-xs">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-gold" /> {siteConfig.address}
                        </span>
                        <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white">
                            <Mail className="h-3.5 w-3.5 text-gold" /> {siteConfig.email}
                        </a>
                    </div>
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <Clock className="h-3.5 w-3.5 text-gold" /> 24/7 Operations Desk
                        </span>
                        <a href={telHref(siteConfig.phones[0])} className="flex items-center gap-2 font-semibold text-white hover:text-gold">
                            <Phone className="h-3.5 w-3.5 text-gold" /> {siteConfig.phones[0]}
                        </a>
                    </div>
                </div>
            </div>

            {/* Main bar */}
            <div
                className={`transition-all duration-300 ${
                    scrolled
                        ? "bg-white shadow-lg shadow-secondary/5"
                        : "border-b border-white/10 bg-transparent"
                }`}
            >
                <div className="container-custom flex items-center justify-between py-3">
                    <Link href="/" className="flex shrink-0 items-center gap-3">
                        <Image
                            src="/assets/images/logo.svg"
                            alt="Rotak Global Logistics logo"
                            width={52}
                            height={52}
                            className="h-12 w-12 rounded-full bg-white object-contain ring-1 ring-slate-200"
                        />
                        <span className="hidden leading-tight sm:block">
                            <span className={`block text-lg font-bold ${scrolled ? "text-secondary" : "text-white"}`}>
                                {siteConfig.name}
                            </span>
                            <span className={`block text-[11px] uppercase tracking-[0.18em] ${scrolled ? "text-slate-500" : "text-white/70"}`}>
                                Maritime Logistics Solutions
                            </span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-gold after:transition-transform ${
                                    isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                                } ${scrolled ? "text-secondary" : "text-white"}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link href="/contact" className="btn btn-gold px-5 py-3">
                            Request a Quote
                        </Link>
                    </nav>

                    <MobileNav light={!scrolled} />
                </div>
            </div>
        </header>
    );
};

export default Header;
