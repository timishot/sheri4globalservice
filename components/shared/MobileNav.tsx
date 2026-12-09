"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navigation, siteConfig, telHref } from "@/constants";
import Link from "next/link";
import Image from "next/image";
import { Mail, Menu, Phone } from "lucide-react";

const MobileNav = ({ light = false }: { light?: boolean }) => {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="p-2 md:hidden" aria-label="Open menu">
                <Menu className={`h-7 w-7 ${light ? "text-white" : "text-secondary"}`} />
            </SheetTrigger>
            <SheetContent className="bg-white p-6">
                <div className="flex h-full flex-col gap-8">
                    <div className="flex items-center gap-3">
                        <Image src="/assets/images/logo.png" alt="" width={40} height={40} className="h-10 w-10" />
                        <SheetTitle className="font-bold text-secondary">{siteConfig.name}</SheetTitle>
                    </div>

                    <nav className="flex flex-col">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="border-b border-slate-100 py-3.5 text-base font-medium text-secondary hover:text-primary"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-gold mt-6">
                            Request a Quote
                        </Link>
                    </nav>

                    <div className="mt-auto space-y-3 rounded-lg bg-accent p-4 text-sm">
                        <p className="font-semibold text-secondary">24/7 Operations Desk</p>
                        {siteConfig.phones.map((phone) => (
                            <a key={phone} href={telHref(phone)} className="flex items-center gap-2 text-slate-700">
                                <Phone className="h-4 w-4 text-primary" /> {phone}
                            </a>
                        ))}
                        <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 break-all text-slate-700">
                            <Mail className="h-4 w-4 shrink-0 text-primary" /> {siteConfig.email}
                        </a>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNav;
