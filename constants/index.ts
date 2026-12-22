export const siteConfig = {
    name: "Rotak Global Logistics",
    legalName: "Rotak Global Logistics Ltd",
    tagline: "Integrated Maritime Solutions",
    description: "Your Integrated Maritime Services Partner",
    email: "sheri4globalservice@gmail.com",
    phone: "+234 708 257 2380, +234 818 518 0269",
    phones: ["+234 708 257 2380", "+234 818 518 0269"],
    address: "5 Road 4, Eliminigwe Port Harcourt , Nigeria",
    // The company's real RC number, e.g. "RC 1234567". Left out of the footer while empty.
    registration: "",
    year: new Date().getFullYear(),
    // Public address of the live site, used for share previews and search data.
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sheri4globalservice.vercel.app",
};

export const siteDescription =
    "Ship agency, husbandry, PPE & technical supply, marine fuel and marine survey services in Port Harcourt and across Nigerian ports. 24/7 operations desk.";

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

export const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact Us", href: "/contact" },
];

export type ServiceIcon = "ship" | "hardhat" | "fuel" | "survey";

export const services: {
    id: string;
    title: string;
    slug: string;
    description: string;
    icon: ServiceIcon;
    highlights: string[];
}[] = [
    {
        id: "ship-agency",
        title: "Ship Agency & Husbandry",
        slug: "ship-agency",
        description: "Dedicated ship agency and husbandry services for seamless port operations.",
        icon: "ship",
        highlights: ["Port clearance & formalities", "Crew changes & visas", "Cash to Master"],
    },
    {
        id: "ppe-supply",
        title: "PPE & Technical Supply",
        slug: "ppe-supply",
        description: "Compliant PPE and maritime technical supply solutions.",
        icon: "hardhat",
        highlights: ["Certified safety equipment", "Marine stores & provisions", "Technical spare parts"],
    },
    // {
    //     id: "clearing-forwarding",
    //     title: "Clearing & Forwarding",
    //     slug: "clearing-forwarding",
    //     description: "Efficient customs clearance and freight forwarding services.",
    //     icon: "container",
    //     highlights: [],
    // },
    {
        id: "marine-fuel",
        title: "Marine Fuel Services",
        slug: "marine-fuel",
        description: "Reliable marine fuel and lubricant delivery (bunkering).",
        icon: "fuel",
        highlights: ["VLSFO, MGO & HFO", "Marine lubricants", "Quality documentation"],
    },
    {
        id: "consultancy-survey",
        title: "Maritime Consultancy & Survey",
        slug: "consultancy-survey",
        description: "Comprehensive maritime consultancy and surveying services.",
        icon: "survey",
        highlights: ["Marine & cargo surveys", "Risk assessments", "Compliance auditing"],
    },
];

export const serviceDetails = {
    "ship-agency": {
        title: "Ship Agency & Husbandry Services",
        description: "Rotak Global Logistics acts as a seamless extension of ship owners and charterers. We manage every aspect of a vessel's port call, ensuring rapid turnaround times and optimal communication.",
        features: [
            "Port Clearance: Full facilitation of port, customs, and immigration formalities",
            "Pilotage and Tug Arrangements: Coordination of essential navigation services",
            "Crew Husbandry: Smooth management of crew changes, visa processing, meet-and-greet services, and local transportation",
            "Cash to Master: Secure delivery of funds",
            "Bunkering Support: Seamless logistical coordination for fuel supply",
            "Vessel Husbandry: Sourcing stores, freshwater, provisions, and coordinating medical support"
        ],
        image: "/assets/images/ship-agency.jpg"
    },
    "ppe-supply": {
        title: "PPE & Maritime Technical Supply",
        description: "We are a trusted procurement partner, specializing in the supply of critical safety equipment and technical parts essential for maintaining operational readiness and safety standards.",
        features: [
            "Personal Protective Equipment (PPE): Safety boots, helmets, high-visibility clothing, breathing apparatus, harnesses, and specific technical PPE",
            "Marine Stores & Provisions: Fresh, frozen, and dry provisions tailored to diverse crew dietary requirements",
            "Technical Spare Parts: Coordination of critical components for engines, deck machinery, and navigation systems",
            "Safety & Firefighting Equipment: Sourcing, testing coordination, and certification support"
        ],
        image: "/assets/images/ppe-supply.jpg"
    },
    // "clearing-forwarding": {
    //     title: "Customs Clearance & Freight Forwarding",
    //     description: "Rotak Global Logistics streamlines the complex process of international cargo logistics. Our experts manage the critical documentation, classification, and physical movement of goods.",
    //     features: [
    //         "Customs Brokerage: Classification, duty assessment, and processing of all required documentation",
    //         "Freight Forwarding: Coordination of full container load (FCL), less-than-container load (LCL), and air freight shipments",
    //         "Multi-Modal Logistics: Seamless end-to-end transport planning from port to inland destinations",
    //         "Project Cargo Logistics: Specialized handling and routing for oversized or sensitive cargo"
    //     ],
    //     image: "/assets/images/clearing-forwarding.jpg"
    // },
    "marine-fuel": {
        title: "Marine Fuel & Lubricant Delivery",
        description: "We coordinate the safe and efficient delivery of various marine fuel types (bunkers) to vessels at anchorage and alongside berths, operating in strict adherence to environmental regulations.",
        features: [
            "VLSFO Supply: Compliant Very Low Sulfur Fuel Oil delivery",
            "MGO (Marine Gas Oil) Supply: For specialized auxiliary engines",
            "HFO (Heavy Fuel Oil): For applicable main engines",
            "Lubricant Supply: Sourcing and coordination of specific marine engine lubricants",
            "Quality Coordination: Liaison for quality analysis and compliance documentation"
        ],
        image: "/assets/images/marine-fuel.jpg"
    },
    "consultancy-survey": {
        title: "Maritime Consultancy & Surveying",
        description: "We offer specialized technical and operational advisory services to the maritime and offshore industries, supporting critical decision-making and ensuring regulatory compliance.",
        features: [
            "Risk Assessments: Detailed operational and technical risk analysis",
            "Regulatory Compliance Auditing: Supporting adherence to flag state, port state, and IMO regulations",
            "Marine Surveying: Pre-purchase inspections, P&I surveys, condition surveys, cargo surveys, hull and machinery surveys",
            "Technical Project Management: Advisory support for new builds or vessel refits"
        ],
        image: "/assets/images/consultancy-survey.jpg"
    }
};

export const coreValues = [
    {
        title: "Integrity",
        description: "We build trust through transparency and ethical conduct in all transactions."
    },
    {
        title: "Precision",
        description: "In a complex industry, we operate with meticulous attention to detail and regulatory compliance."
    },
    {
        title: "Innovation",
        description: "We continually adopt modern logistical and communication tools to streamline operations."
    },
    {
        title: "HSE Commitment",
        description: "We prioritize the health, safety, and environment of our employees and clients above all else."
    }
];

export const valueProps = [
    {
        title: "Reliability",
        description: "24/7 support and on-time execution."
    },
    {
        title: "Technical Expertise",
        description: "Comprehensive knowledge of maritime regulations and operations."
    },
    {
        title: "Operational Safety",
        description: "Unwavering commitment to HSE and regulatory compliance."
    }
];

// Headline figures shown under the home hero. Keep these accurate.
export const stats = [
    { value: "10+", label: "Years of maritime support" },
    { value: "24/7", label: "Operations desk & hotline" },
    { value: "4", label: "Integrated service lines" },
    { value: "1", label: "Point of contact per port call" },
];

// How a port call is handled, in the order clients experience it.
export const processSteps = [
    {
        title: "Inquiry & PDA",
        description: "Share your vessel details and ETA. We respond quickly with a transparent proforma disbursement account.",
    },
    {
        title: "Pre-Arrival Planning",
        description: "We line up berthing, pilotage, tugs, clearance documents, crew logistics and supplies before you arrive.",
    },
    {
        title: "Port Call Execution",
        description: "Our boarding team attends the vessel and coordinates authorities, suppliers and service providers on the ground.",
    },
    {
        title: "Sailing & Final DA",
        description: "Clearance for departure, a full statement of facts and a final disbursement account with supporting documents.",
    },
];

// Where we operate. Update to reflect the ports actually served.
export const ports = [
    "Port Harcourt",
    "Onne",
    "Bonny",
    "Lagos (Apapa & Tin Can)",
    "Warri",
    "Calabar",
];

export const industries = [
    "Tankers & Oil Majors",
    "Offshore & Oil Field Support",
    "Dry Bulk & General Cargo",
    "Container Lines",
    "Charterers & Operators",
    "Cargo Interests & Traders",
];

export const featuredServices = [
    {
        title: "Ship Agency",
        description: "Dedicated port agency and husbandry services",
        link: "/services/ship-agency",
        image: "/assets/images/ship-agency.jpg"
    },
    {
        title: "PPE & Technical Supply",
        description: "Compliant safety equipment and technical parts",
        link: "/services/ppe-supply",
        image: "/assets/images/ppe-supply.jpg"
    },
    {
        title: "Marine Fuel",
        description: "Reliable bunkering and lubricant delivery",
        link: "/services/marine-fuel",
        image: "/assets/images/marine-fuel.jpg"
    }
];
