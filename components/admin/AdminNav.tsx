"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, LogOut, Settings, Truck } from "lucide-react";
import { logout } from "@/lib/admin/actions";

const links = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/invoices", label: "Invoices", icon: FileText },
    { href: "/admin/delivery-notes", label: "Delivery notes", icon: Truck },
    { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminNav() {
    const pathname = usePathname();
    const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

    return (
        <header className="sticky top-0 z-40 bg-secondary text-white shadow print:hidden">
            <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:px-6">
                <Link href="/admin" className="mr-4 hidden py-3 font-bold sm:block">Back office</Link>
                <nav className="flex flex-1 overflow-x-auto">
                    {links.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-4 text-sm font-medium transition-colors ${
                                active(href) ? "border-gold text-white" : "border-transparent text-white/70 hover:text-white"
                            }`}
                        >
                            <Icon className="h-4 w-4" />
                            <span className={href === "/admin" ? "hidden sm:inline" : ""}>{label}</span>
                        </Link>
                    ))}
                </nav>
                <form action={logout}>
                    <button className="flex items-center gap-2 px-2 py-4 text-sm text-white/70 hover:text-white" title="Sign out">
                        <LogOut className="h-4 w-4" />
                        <span className="hidden sm:inline">Sign out</span>
                    </button>
                </form>
            </div>
        </header>
    );
}
