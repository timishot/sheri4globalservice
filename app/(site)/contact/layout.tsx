import type { Metadata } from "next";

// The contact page is a client component, so its metadata lives here.
export const metadata: Metadata = {
    title: "Contact Us & Request a Quote",
    description:
        "Contact Rotak Global Logistics' 24/7 operations desk in Port Harcourt. Send vessel details and ETA for a ship agency, supply, bunkering or survey quotation.",
    alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
