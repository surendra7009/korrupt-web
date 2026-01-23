"use client";

import Link from "next/link";
import { Truck, RotateCcw, Shield, Package, ArrowRight, Sparkles, ChevronRight, Check, X } from "lucide-react";

export default function ShippingReturnsPage() {
    return (
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Policies
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                        Shipping & Returns
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                        Fast, secure delivery. Easy returns within 14 days.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto space-y-16">
                    {/* Quick Info Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { icon: Truck, title: "Free Shipping", desc: "Orders over ₹5,000", highlight: true },
                            { icon: Package, title: "5-7 Days", desc: "Standard delivery" },
                            { icon: RotateCcw, title: "14-Day Returns", desc: "Easy returns" },
                            { icon: Shield, title: "100% Secure", desc: "Safe payments" },
                        ].map((item) => (
                            <div key={item.title} className="group border border-border bg-card p-6 text-center hover:border-foreground/30 transition-all duration-300">
                                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center border border-border group-hover:border-brand transition-colors">
                                    <item.icon className={`w-6 h-6 ${item.highlight ? "text-green-600" : "text-foreground"} group-hover:text-brand transition-colors`} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Shipping Information */}
                    <div className="border border-border bg-card p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Shipping Information
                            </h2>
                        </div>

                        <div className="space-y-8">
                            {/* Delivery Times */}
                            <div className="border border-border bg-background p-6">
                                <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-6">
                                    Delivery Times
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { method: "Standard Shipping", price: "FREE", time: "5-7 Business Days" },
                                        { method: "Express Shipping", price: "₹200", time: "2-3 Business Days" },
                                    ].map((row) => (
                                        <div key={row.method} className="flex justify-between items-center py-4 border-b border-border last:border-0">
                                            <div className="flex items-center gap-4">
                                                <Truck className="w-5 h-5 text-muted-foreground" />
                                                <div>
                                                    <span className="text-foreground font-bold">{row.method}</span>
                                                    <span className="ml-2 text-xs text-green-600 font-mono">({row.price})</span>
                                                </div>
                                            </div>
                                            <span className="text-muted-foreground font-mono">{row.time}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-6 text-xs text-muted-foreground border-l-2 border-border pl-4">
                                    * Delivery times may vary during peak seasons or for remote locations. Processing time: 1-2 business days before dispatch.
                                </p>
                            </div>

                            {/* Locations & Tracking */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="border border-border bg-background p-6">
                                    <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-4">
                                        Shipping Locations
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-4">
                                        We currently ship to all locations within India. International shipping coming soon.
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Note: We do not ship to P.O. boxes. Please provide a complete street address.
                                    </p>
                                </div>
                                <div className="border border-border bg-background p-6">
                                    <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-4">
                                        Order Tracking
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-4">
                                        Once your order ships, you'll receive a tracking number via email and SMS.
                                    </p>
                                    <Link href="/track-order" className="inline-flex items-center gap-2 text-foreground text-sm hover:text-brand transition-colors">
                                        Track Your Order <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Returns & Exchanges */}
                    <div className="border border-border bg-card p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Returns & Exchanges
                            </h2>
                        </div>

                        <div className="space-y-8">
                            {/* Policy */}
                            <div className="border border-border bg-background p-6">
                                <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-4">
                                    Return Policy
                                </h3>
                                <p className="text-muted-foreground text-sm mb-6">
                                    We offer a <span className="text-foreground font-bold">14-day return window</span> from the date of delivery. Items must be unworn, unwashed, and in original condition with all tags attached.
                                </p>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="border border-border p-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Check className="w-5 h-5 text-green-600" />
                                            <span className="text-sm font-bold text-foreground uppercase tracking-wider">Eligible</span>
                                        </div>
                                        <ul className="space-y-2 text-xs text-muted-foreground">
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-600 rounded-full" />Unworn items with original tags</li>
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-600 rounded-full" />Items in original packaging</li>
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-600 rounded-full" />Items without damage or alterations</li>
                                        </ul>
                                    </div>
                                    <div className="border border-brand/30 bg-brand/5 p-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <X className="w-5 h-5 text-brand" />
                                            <span className="text-sm font-bold text-brand uppercase tracking-wider">Not Eligible</span>
                                        </div>
                                        <ul className="space-y-2 text-xs text-brand/80">
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-brand rounded-full" />Worn or washed items</li>
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-brand rounded-full" />Items with removed or damaged tags</li>
                                            <li className="flex items-center gap-2"><div className="w-1 h-1 bg-brand rounded-full" />Final sale items</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* How to Return */}
                            <div className="border border-border bg-background p-6">
                                <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-6">
                                    How to Return
                                </h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {[
                                        { step: "01", title: "Initiate Return", desc: "Contact us at support@korrupt.com or call +91 98765 43210 with your order ID." },
                                        { step: "02", title: "Pack Your Items", desc: "Securely pack items in original packaging with all tags and labels intact." },
                                        { step: "03", title: "Ship the Return", desc: "We'll provide a prepaid return label. Drop off at any courier location." },
                                        { step: "04", title: "Receive Refund", desc: "Once received and inspected (3-5 days), refund processed within 5-7 business days." },
                                    ].map((item) => (
                                        <div key={item.step} className="flex gap-4 p-4 border border-border hover:border-foreground/30 transition-colors">
                                            <div className="flex-shrink-0 w-12 h-12 bg-foreground text-background flex items-center justify-center font-mono font-black text-sm">
                                                {item.step}
                                            </div>
                                            <div>
                                                <p className="text-foreground font-bold mb-1">{item.title}</p>
                                                <p className="text-xs text-muted-foreground">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Exchanges Note */}
                            <div className="border border-border bg-background p-6">
                                <h3 className="text-sm font-bold text-brand uppercase tracking-wider mb-4">
                                    Exchanges
                                </h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    We currently don't offer direct exchanges. If you need a different size or color, please return the original item and place a new order.
                                </p>
                                <p className="text-xs text-muted-foreground border-l-2 border-brand/50 pl-4">
                                    Pro tip: To ensure you get the size you want, place your new order before returning the original item, as popular items sell out quickly.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* FAQs */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Common Questions
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { q: "Can I cancel my order?", a: "Orders can be cancelled within 2 hours of placement by contacting support. After this, the order enters processing and cannot be cancelled." },
                                { q: "What if my item arrives damaged?", a: "Contact us immediately with photos of the damage. We'll arrange a replacement or full refund at no cost to you." },
                                { q: "Do you offer gift wrapping?", a: "Currently, we don't offer gift wrapping. However, all items arrive in premium KORRUPT packaging." },
                                { q: "What payment methods do you accept?", a: "We accept UPI, credit/debit cards, digital wallets, and cash on delivery for select locations." },
                            ].map((faq, idx) => (
                                <div key={idx} className="group border border-border bg-card p-6 hover:border-foreground/30 transition-all duration-300">
                                    <h3 className="text-foreground font-bold mb-3 group-hover:text-brand transition-colors">{faq.q}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center max-w-2xl mx-auto border border-border p-12 bg-card">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                                Support
                            </p>
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        </div>

                        <h3 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight mb-4">
                            Need More Help?
                        </h3>
                        <p className="text-muted-foreground mb-8">
                            Our support team is here to assist you with any questions.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
                            >
                                Contact Support
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="mailto:support@korrupt.com"
                                className="inline-flex items-center gap-3 px-10 py-5 border border-border text-foreground font-bold text-sm tracking-widest uppercase hover:border-foreground hover:bg-card transition-all duration-300"
                            >
                                Email Us
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
