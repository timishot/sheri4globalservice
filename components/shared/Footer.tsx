import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { navigation, services, siteConfig, telHref } from "@/constants";

const Footer = () => {
    return (
        <footer className="bg-navy-900 text-white">
            <div className="container-custom grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
                {/* Brand */}
                <div className="lg:col-span-4">
                    <div className="mb-5 flex items-center gap-3">
                        <Image
                            src="/assets/images/logo.svg"
                            alt="Rotak Global Logistics logo"
                            width={56}
                            height={56}
                            className="h-14 w-14 rounded-full bg-white object-contain"
                        />
                        <div>
                            <p className="text-lg font-bold">{siteConfig.name}</p>
                            <p className="text-xs uppercase tracking-[0.18em] text-white/60">{siteConfig.tagline}</p>
                        </div>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-white/60">
                        Ship agency, technical supply, bunkering and marine survey services for ship owners,
                        charterers and cargo interests calling at Nigerian ports.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold">
                        <Clock className="h-3.5 w-3.5" /> Operations desk open 24/7
                    </div>
                </div>

                {/* Services */}
                <div className="lg:col-span-3">
                    <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Services</h4>
                    <ul className="space-y-3 text-sm">
                        {services.map((service) => (
                            <li key={service.id}>
                                <Link href={`/services/${service.slug}`} className="text-white/60 transition-colors hover:text-gold">
                                    {service.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Company */}
                <div className="lg:col-span-2">
                    <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Company</h4>
                    <ul className="space-y-3 text-sm">
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <Link href={item.href} className="text-white/60 transition-colors hover:text-gold">
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="lg:col-span-3">
                    <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
                    <ul className="space-y-4 text-sm text-white/60">
                        <li className="flex gap-3">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                            {siteConfig.address}
                        </li>
                        {siteConfig.phones.map((phone) => (
                            <li key={phone}>
                                <a href={telHref(phone)} className="flex gap-3 hover:text-white">
                                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {phone}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href={`mailto:${siteConfig.email}`} className="flex gap-3 break-all hover:text-white">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {siteConfig.email}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="container-custom flex flex-col gap-2 py-6 text-xs text-white/50 md:flex-row md:justify-between">
                    <p>© {siteConfig.year} {siteConfig.legalName}. All rights reserved.</p>
                    {siteConfig.registration && <p>{siteConfig.registration}</p>}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
