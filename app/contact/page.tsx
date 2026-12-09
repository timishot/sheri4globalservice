"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { services, siteConfig, telHref } from "@/constants";
import PageHero from "@/components/shared/PageHero";

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    vessel: "",
    port: "",
    eta: "",
    message: "",
};

const inputClass =
    "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const labelClass = "mb-2 block text-sm font-medium text-secondary";

export default function ContactPage() {
    const [formData, setFormData] = useState(emptyForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE;
            const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    ...formData,
                    _subject: `New Contact Form Submission from ${formData.name}`,
                }),
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData(emptyForm);
            } else {
                const data = await response.json();
                setError(data.error || "Failed to send message. Please try again.");
            }
        } catch {
            setError("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <>
            <PageHero
                eyebrow="Contact Us"
                title="Talk to our 24/7 operations desk"
                description="Share your requirements or vessel details and our team will respond promptly with the support or quotation you need."
                image="/assets/images/hero-ship.jpg"
                crumbs={[{ name: "Contact Us" }]}
            />

            <section className="section-padding bg-slate-50">
                <div className="container-custom grid grid-cols-1 gap-10 lg:grid-cols-3">
                    {/* Contact info */}
                    <aside className="space-y-6">
                        <div className="rounded-lg bg-secondary p-8 text-white">
                            <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-gold" /> Available 24/7
                            </span>
                            <h2 className="mt-5 text-2xl font-semibold text-white">Operations Hotline</h2>
                            <div className="mt-4 space-y-2">
                                {siteConfig.phones.map((phone) => (
                                    <a key={phone} href={telHref(phone)} className="flex items-center gap-3 text-lg font-semibold hover:text-gold">
                                        <Phone className="h-5 w-5 text-gold" /> {phone}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6 rounded-lg bg-white p-8 ring-1 ring-slate-200">
                            {[
                                { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                                { icon: MapPin, label: "Head Office", value: siteConfig.address },
                                { icon: Clock, label: "Office Hours", value: "Operations desk: 24 hours, 7 days a week" },
                            ].map(({ icon: Icon, label, value, href }) => (
                                <div key={label} className="flex gap-4">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
                                        {href ? (
                                            <a href={href} className="break-all font-medium text-secondary hover:text-primary">{value}</a>
                                        ) : (
                                            <p className="font-medium text-secondary">{value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>

                    {/* Form */}
                    <div className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-10 lg:col-span-2">
                        {submitted ? (
                            <div className="flex flex-col items-center py-16 text-center">
                                <CheckCircle2 className="h-16 w-16 text-primary" />
                                <h2 className="heading-3 mt-6">Thank you!</h2>
                                <p className="mt-3 max-w-md text-slate-600">
                                    Your message has been sent successfully. Our team will get back to you shortly.
                                </p>
                                <div className="mt-8 flex gap-4">
                                    <button onClick={() => setSubmitted(false)} className="btn btn-outline-dark">
                                        Send another
                                    </button>
                                    <Link href="/" className="btn btn-primary">Return home</Link>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="eyebrow mb-3">Request a quote</p>
                                <h2 className="heading-3">Tell us what you need</h2>
                                <p className="mt-2 text-slate-600">Fields marked * are required. Vessel details help us prepare an accurate proforma.</p>

                                {error && (
                                    <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <label htmlFor="name" className={labelClass}>Full Name *</label>
                                            <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className={labelClass}>Email Address *</label>
                                            <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className={labelClass}>Phone</label>
                                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="company" className={labelClass}>Company</label>
                                            <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="service" className={labelClass}>Service of Interest *</label>
                                        <select id="service" name="service" required value={formData.service} onChange={handleChange} className={inputClass}>
                                            <option value="">Select a service</option>
                                            {services.map((s) => (
                                                <option key={s.id} value={s.slug}>{s.title}</option>
                                            ))}
                                            <option value="other">Other / General inquiry</option>
                                        </select>
                                    </div>

                                    <fieldset className="rounded-md border border-dashed border-slate-300 p-5">
                                        <legend className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Vessel details (optional)
                                        </legend>
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                            <div>
                                                <label htmlFor="vessel" className={labelClass}>Vessel Name / IMO</label>
                                                <input type="text" id="vessel" name="vessel" value={formData.vessel} onChange={handleChange} className={inputClass} />
                                            </div>
                                            <div>
                                                <label htmlFor="port" className={labelClass}>Port of Call</label>
                                                <input type="text" id="port" name="port" value={formData.port} onChange={handleChange} className={inputClass} />
                                            </div>
                                            <div>
                                                <label htmlFor="eta" className={labelClass}>ETA</label>
                                                <input type="date" id="eta" name="eta" value={formData.eta} onChange={handleChange} className={inputClass} />
                                            </div>
                                        </div>
                                    </fieldset>

                                    <div>
                                        <label htmlFor="message" className={labelClass}>Message *</label>
                                        <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange} className={inputClass} />
                                    </div>

                                    <button type="submit" disabled={isSubmitting} className="btn btn-gold w-full disabled:opacity-50 md:w-auto">
                                        {isSubmitting ? "Sending..." : <>Send Message <Send className="h-4 w-4" /></>}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
