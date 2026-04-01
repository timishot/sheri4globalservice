import type { Metadata } from 'next';
import { Outfit, Geist } from 'next/font/google';
import './globals.css';
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
    title: 'Sheri4GlobalService | Integrated Maritime Solutions',
    description: 'Your Integrated Maritime Services Partner. Providing End-to-End Solutions, From Port Husbandry to Technical Supplies and Global Logistics.',
    keywords: 'maritime, shipping, logistics, bunkering, ship agency, PPE, clearing and forwarding',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={cn("font-sans", geist.variable)}>
        <body className={outfit.className}>
        <Header />
        <main>{children}</main>
        <Footer />

        </body>
        </html>
    );
}