// types/index.ts
export interface Service {
    id: string;
    title: string;
    slug: string;
    description: string;
    icon: string;
    subServices: string[];
    whyChooseUs: string[];
    imageUrl: string;
    featured?: boolean;
}

export interface CaseStudy {
    id: string;
    title: string;
    slug: string;
    service: string;
    description: string;
    challenge: string;
    solution: string;
    results: string[];
    imageUrl: string;
    date: string;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    category: string;
    author: string;
    authorImage?: string;
    date: string;
    readTime: number;
    imageUrl: string;
    featured?: boolean;
}

export interface ContactFormData {
    name: string;
    company: string;
    email: string;
    phone: string;
    serviceInterest: string;
    message: string;
}