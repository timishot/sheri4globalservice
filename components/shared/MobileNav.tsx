"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navigation } from "@/constants";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

const MobileNav = () => {
    return (
        <Sheet>
            <SheetTrigger className="md:hidden p-2">
                <Menu className="w-6 h-6 text-gray-700" />
            </SheetTrigger>
            <SheetContent className="bg-white p-6">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <span className="text-white font-bold text-sm">S</span>
                        </div>
                        <span className="font-semibold text-gray-900">Sheri4GlobalService</span>
                    </div>

                    <nav className="flex flex-col gap-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-gray-700 font-medium hover:text-primary transition-colors py-2"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="mt-4 px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-center font-medium"
                        >
                            Request a Quote
                        </Link>
                    </nav>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNav;