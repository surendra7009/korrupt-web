"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Youtube, Mail, ArrowRight, Sparkles, Twitter } from "lucide-react";

export function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer className="bg-black border-t-2 border-white/10 relative overflow-hidden">
            {/* Background effect */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-[128px]" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Newsletter Section */}
                <div className="py-16 border-b border-white/10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                                Stay Connected
                            </p>
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        </div>

                        <h3 className="text-3xl md:text-4xl font-heading font-black text-white uppercase tracking-tighter mb-4">
                            Join The Movement
                        </h3>
                        <p className="text-zinc-500 mb-8 max-w-md mx-auto">
                            Get early access to drops, exclusive offers, and updates from the outliers.
                        </p>

                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                required
                                className="flex-1 px-6 py-4 bg-zinc-950 border-2 border-white/20 text-white font-mono focus:border-white focus:outline-none transition-all"
                            />
                            <button
                                type="submit"
                                className="px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                {subscribed ? "Subscribed!" : "Subscribe"}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Main Footer */}
                <div className="py-16 grid md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="group inline-block mb-6">
                            <div className="text-3xl font-heading font-black tracking-tighter">
                                <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent group-hover:from-red-500 group-hover:via-white group-hover:to-red-500 transition-all duration-500">
                                    KORRUPT
                                </span>
                            </div>
                            <div className="text-[9px] font-bold tracking-[0.3em] text-zinc-600 uppercase mt-1">
                                Built to Disrupt
                            </div>
                        </Link>
                        <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                            Luxury streetwear engineered for those who refuse to conform. Limited pieces, unlimited impact.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                                { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="group w-10 h-10 flex items-center justify-center border-2 border-white/10 hover:border-red-500 hover:bg-red-500/10 transition-all"
                                >
                                    <social.icon className="w-4 h-4 text-white group-hover:text-red-500 transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-xs font-bold tracking-[0.3em] text-white uppercase mb-6 flex items-center gap-2">
                            <div className="w-4 h-px bg-red-500" />
                            Shop
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { label: "All Products", href: "/shop" },
                                { label: "Drop 01", href: "/drop-01", highlight: true },
                                { label: "Hoodies", href: "/shop?category=hoodies" },
                                { label: "T-Shirts", href: "/shop?category=tees" },
                                { label: "Accessories", href: "/shop?category=accessories" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className={`group flex items-center gap-2 text-sm transition-colors ${link.highlight ? "text-red-500 hover:text-red-400" : "text-zinc-500 hover:text-white"
                                            }`}
                                    >
                                        <span className="w-0 h-px bg-current transition-all group-hover:w-3" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-xs font-bold tracking-[0.3em] text-white uppercase mb-6 flex items-center gap-2">
                            <div className="w-4 h-px bg-red-500" />
                            Support
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { label: "Contact Us", href: "/contact" },
                                { label: "Size Guide", href: "/size-guide" },
                                { label: "Shipping & Returns", href: "/shipping-returns" },
                                { label: "Track Order", href: "/track-order" },
                                { label: "FAQ", href: "/contact#faq" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <span className="w-0 h-px bg-current transition-all group-hover:w-3" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-xs font-bold tracking-[0.3em] text-white uppercase mb-6 flex items-center gap-2">
                            <div className="w-4 h-px bg-red-500" />
                            Company
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { label: "About Us", href: "/about" },
                                { label: "Lookbook", href: "/lookbook" },
                                { label: "Press", href: "#" },
                                { label: "Careers", href: "#" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <span className="w-0 h-px bg-current transition-all group-hover:w-3" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Contact */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <p className="text-xs text-zinc-600 uppercase tracking-wider mb-2">Contact</p>
                            <a href="mailto:support@korrupt.com" className="text-sm text-white hover:text-red-500 transition-colors font-mono">
                                support@korrupt.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-8 border-t-2 border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Copyright */}
                    <p className="text-xs text-zinc-600 font-mono">
                        © {new Date().getFullYear()} KORRUPT. All rights reserved.
                    </p>

                    {/* Legal */}
                    <div className="flex items-center gap-8">
                        {[
                            { label: "Privacy Policy", href: "#" },
                            { label: "Terms of Service", href: "#" },
                            { label: "Refund Policy", href: "/shipping-returns" },
                        ].map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-xs text-zinc-600 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Payment Methods */}
                    <div className="flex items-center gap-3">
                        {["VISA", "MC", "UPI", "COD"].map((method) => (
                            <span key={method} className="px-2 py-1 text-[10px] font-mono text-zinc-600 border border-white/10">
                                {method}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
