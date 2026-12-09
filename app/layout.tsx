import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { siteConfig, siteDescription } from "@/constants";


const outfit = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-outfit",
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: `${siteConfig.legalName} | Ship Agency & Maritime Services in Nigeria`,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteDescription,
    keywords: [
        "ship agency Nigeria",
        "ship agent Port Harcourt",
        "husbandry services",
        "Onne port agency",
        "marine fuel bunkering Nigeria",
        "PPE supply",
        "marine survey Nigeria",
    ],
    openGraph: {
        type: "website",
        siteName: siteConfig.name,
        locale: "en_NG",
        title: `${siteConfig.legalName} | Ship Agency & Maritime Services in Nigeria`,
        description: siteDescription,
        images: [{ url: "/assets/images/about-ship.jpg", width: 2400, height: 1600, alt: "Vessels at anchor" }],
    },
    twitter: { card: "summary_large_image" },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={outfit.variable}>
        <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
