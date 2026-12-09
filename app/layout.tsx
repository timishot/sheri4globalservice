import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { ports, services, siteConfig } from "@/constants";


const outfit = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-outfit",
});

const description =
    "Ship agency, husbandry, PPE & technical supply, marine fuel and marine survey services in Port Harcourt and across Nigerian ports. 24/7 operations desk.";

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: `${siteConfig.legalName} | Ship Agency & Maritime Services in Nigeria`,
        template: `%s | ${siteConfig.name}`,
    },
    description,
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
        description,
        images: [{ url: "/assets/images/about-ship.jpg", width: 2400, height: 1600, alt: "Vessels at anchor" }],
    },
    twitter: { card: "summary_large_image" },
};

// Business details for search engines (Google local results, knowledge panel).
const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/assets/images/logo.png`,
    image: `${siteConfig.url}/assets/images/about-ship.jpg`,
    email: siteConfig.email,
    telephone: siteConfig.phones,
    address: {
        "@type": "PostalAddress",
        streetAddress: "5 Road 4, Eliminigwe",
        addressLocality: "Port Harcourt",
        addressRegion: "Rivers",
        addressCountry: "NG",
    },
    openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
    },
    areaServed: ports.map((port) => ({ "@type": "Place", name: `${port}, Nigeria` })),
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Maritime services",
        itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.description,
                url: `${siteConfig.url}/services/${service.slug}`,
            },
        })),
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={outfit.variable}>
        <body className="font-sans antialiased">
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        </body>
        </html>
    );
}
