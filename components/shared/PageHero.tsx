import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description?: string;
    image: string;
    crumbs?: { name: string; href?: string }[];
}

export default function PageHero({ eyebrow, title, description, image, crumbs = [] }: PageHeroProps) {
    return (
        <section className="relative isolate overflow-hidden bg-secondary pt-40 pb-20 md:pt-48 md:pb-28">
            <Image
                src={image}
                alt=""
                fill
                preload
                sizes="100vw"
                className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/95 via-secondary/85 to-secondary/40" />

            <div className="container-custom">
                <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                    <Link href="/" className="hover:text-white">Home</Link>
                    {crumbs.map((crumb) => (
                        <span key={crumb.name} className="flex items-center gap-1.5">
                            <ChevronRight className="h-3.5 w-3.5" />
                            {crumb.href ? (
                                <Link href={crumb.href} className="hover:text-white">{crumb.name}</Link>
                            ) : (
                                <span className="text-white">{crumb.name}</span>
                            )}
                        </span>
                    ))}
                </nav>
                <p className="eyebrow eyebrow-light mb-4">{eyebrow}</p>
                <h1 className="heading-1 max-w-3xl text-white">{title}</h1>
                {description && (
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
                )}
            </div>
        </section>
    );
}
