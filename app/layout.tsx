import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";


const outfit = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-outfit",
});

export const metadata: Metadata = {
    title: "Sheri4GlobalService - Integrated Maritime Solutions",
    description: "Your Integrated Maritime Services Partner. Providing End-to-End Solutions, From Port Husbandry to Technical Supplies and Global Logistics.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={outfit.variable}>
        <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        </body>
        </html>
    );
}