"use client";

import { useState } from "react";
import { Mail, Phone, MessageCircle, ArrowRight, Sparkles, Clock, MapPin } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            alert("Message sent! (Demo only)");
            setFormData({ name: "", email: "", subject: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Get In Touch
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                        Contact Us
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                        Have questions? We're here to help. Reach out and we'll respond within 24 hours.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="border border-border bg-card p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Send Message
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-foreground uppercase mb-3">
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-5 py-4 bg-background border border-border text-foreground font-mono focus:border-foreground focus:outline-none transition-all"
                                        placeholder="Your name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-foreground uppercase mb-3">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-5 py-4 bg-background border border-border text-foreground font-mono focus:border-foreground focus:outline-none transition-all"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold tracking-wider text-foreground uppercase mb-3">
                                    Subject *
                                </label>
                                <select
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-5 py-4 bg-background border border-border text-foreground focus:border-foreground focus:outline-none transition-all cursor-pointer"
                                >
                                    <option value="">Select a subject</option>
                                    <option value="order">Order Inquiry</option>
                                    <option value="product">Product Question</option>
                                    <option value="shipping">Shipping & Returns</option>
                                    <option value="wholesale">Wholesale/Collaboration</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold tracking-wider text-foreground uppercase mb-3">
                                    Message *
                                </label>
                                <textarea
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    rows={6}
                                    className="w-full px-5 py-4 bg-background border border-border text-foreground font-mono focus:border-foreground focus:outline-none transition-all resize-none"
                                    placeholder="Tell us how we can help..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-10">
                        {/* Contact Methods */}
                        <div className="border border-border bg-card p-10">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                                <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                    Direct Contact
                                </h2>
                            </div>

                            <div className="space-y-8">
                                {[
                                    {
                                        icon: Mail,
                                        title: "Email",
                                        value: "support@korrupt.com",
                                        link: "mailto:support@korrupt.com",
                                        sub: "We respond within 24 hours"
                                    },
                                    {
                                        icon: Phone,
                                        title: "Phone",
                                        value: "+91 98765 43210",
                                        link: "tel:+919876543210",
                                        sub: "Mon-Fri, 10AM-6PM IST"
                                    },
                                    {
                                        icon: MessageCircle,
                                        title: "WhatsApp",
                                        value: "+91 98765 43210",
                                        link: "https://wa.me/919876543210",
                                        sub: "Quick responses"
                                    },
                                ].map((item) => (
                                    <a
                                        key={item.title}
                                        href={item.link}
                                        className="group flex items-start gap-6 p-6 border border-border bg-background hover:border-foreground/30 transition-all duration-300"
                                    >
                                        <div className="w-14 h-14 flex items-center justify-center border border-border group-hover:border-brand transition-colors">
                                            <item.icon className="w-6 h-6 text-foreground group-hover:text-brand transition-colors" strokeWidth={1.5} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">
                                                {item.title}
                                            </h3>
                                            <p className="text-lg font-mono text-foreground group-hover:text-brand transition-colors">
                                                {item.value}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all mt-4" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="border border-border bg-card p-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                                <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                    Quick Info
                                </h2>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: Clock, label: "Response Time", value: "< 24 Hours" },
                                    { icon: MapPin, label: "Shipping", value: "Pan-India" },
                                ].map((item) => (
                                    <div key={item.label} className="p-5 border border-border bg-background">
                                        <item.icon className="w-5 h-5 text-brand mb-3" strokeWidth={1.5} />
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                                        <p className="text-xl font-mono font-bold text-foreground">{item.value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-border space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Shipping:</span>
                                    <span className="text-foreground font-mono">5-7 business days</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Returns:</span>
                                    <span className="text-foreground font-mono">14 days from delivery</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Size Guide:</span>
                                    <span className="text-foreground font-mono">On each product page</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
