"use client";

import { useState } from "react";
import { siteConfig } from "@/constants";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            // Replace with your Formspree form ID
            const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE; // Get this from formspree.io
            const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    company: formData.company,
                    service: formData.service,
                    message: formData.message,
                    _subject: `New Contact Form Submission from ${formData.name}`,
                }),
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({
                    name: "",
                    email: "",
                    company: "",
                    service: "",
                    message: "",
                });
            } else {
                const data = await response.json();
                setError(data.error || "Failed to send message. Please try again.");
            }
        } catch (error) {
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

    if (submitted) {
        return (
            <>
                <section className="bg-accent pt-32 pb-16">
                    <div className="container-custom text-center">
                        <h1 className="heading-1 text-primary mb-4">Thank You!</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Your message has been sent successfully. Our team will get back to you shortly.
                        </p>
                        <div className="mt-8">
                            <a href="/" className="text-primary hover:underline">Return to Homepage →</a>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    return (
        <>
            {/* Hero Section */}
            <section className="bg-accent pt-32 pb-16">
                <div className="container-custom text-center">
                    <h1 className="heading-1 text-primary mb-4">Contact Sheri4GlobalService</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        We operate a 24/7 inquiry service. Our dedicated teams are ready to address your requirements immediately.
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Contact Info */}
                        <div className="lg:col-span-1">
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Address</p>
                                        <p className="text-gray-700">{siteConfig.address}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Phone (24/7 Hotline)</p>
                                        <p className="text-gray-700">{siteConfig.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="text-gray-700">{siteConfig.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            {error && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                                        Company
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                                        Service of Interest *
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        required
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="ship-agency">Ship Agency & Husbandry</option>
                                        <option value="ppe-supply">PPE & Technical Supply</option>
                                        <option value="clearing-forwarding">Clearing & Forwarding</option>
                                        <option value="marine-fuel">Marine Fuel Services</option>
                                        <option value="consultancy-survey">Maritime Consultancy & Survey</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full md:w-auto px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium disabled:opacity-50"
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}