import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { ports, services, siteConfig, siteDescription as description } from "@/constants";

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

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
            />
            <Header />
            <main>{children}</main>
            <Footer />
        </>
    );
}
