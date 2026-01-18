"use client";

import { Maximize2, Zap, Shield } from "lucide-react";

const CRAFTSMANSHIP_DETAILS = [
    {
        icon: Maximize2,
        title: "Heavy Weight Construction",
        spec: "500+ GSM Cotton",
        description: "Triple-layered fabric engineered to last decades, not seasons. Each piece weighs what quality should.",
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2830&auto=format&fit=crop",
    },
    {
        icon: Zap,
        title: "Precision Engineering",
        spec: "Reinforced Stitching",
        description: "Every seam is reinforced with industrial-grade threading. Built for chaos, made to endure.",
        image: "https://images.unsplash.com/photo-1620799140188-3b2a7c2e0e12?q=80&w=2944&auto=format&fit=crop",
    },
    {
        icon: Shield,
        title: "Lifetime Durability",
        spec: "Guaranteed Quality",
        description: "We stand behind every piece. This isn't fast fashion—it's an investment in never settling.",
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=2787&auto=format&fit=crop",
    },
];

export function CraftsmanshipShowcase() {
    return (
        <section className="relative py-32 bg-zinc-950">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="mb-20 max-w-3xl">
                    <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase mb-4">
                        Uncompromising Quality
                    </p>
                    <h2 className="text-5xl md:text-7xl font-heading font-black text-white uppercase tracking-tighter leading-none mb-6">
                        Engineered
                        <br />
                        To Last
                    </h2>
                    <p className="text-lg text-zinc-500">
                        Every detail matters. Every choice is intentional. We don't cut corners—we eliminate them entirely.
                    </p>
                </div>

                {/* Details Grid */}
                <div className="space-y-24">
                    {CRAFTSMANSHIP_DETAILS.map((detail, index) => (
                        <div
                            key={index}
                            className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Image */}
                            <div className={`relative aspect-[4/3] overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                                <div
                                    className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700"
                                    style={{ backgroundImage: `url(${detail.image})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                {/* Floating Spec Badge */}
                                <div className="absolute bottom-6 right-6">
                                    <div className="px-4 py-2 bg-white text-black">
                                        <p className="text-xs font-mono font-bold uppercase tracking-wider">
                                            {detail.spec}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                                <div className="inline-flex p-4 bg-red-500/10 border border-red-500/20">
                                    <detail.icon className="w-8 h-8 text-red-500" />
                                </div>

                                <h3 className="text-3xl md:text-4xl font-heading font-bold text-white uppercase tracking-tight">
                                    {detail.title}
                                </h3>

                                <p className="text-lg text-zinc-400 leading-relaxed">
                                    {detail.description}
                                </p>

                                {/* Divider */}
                                <div className="w-24 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-24 pt-12 border-t border-white/5 text-center">
                    <p className="text-sm text-zinc-600 uppercase tracking-wider mb-4">
                        Quality You Can Feel
                    </p>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-6">
                        Experience the difference firsthand
                    </h3>
                    <a
                        href="/about"
                        className="inline-block text-sm text-red-500 font-bold uppercase tracking-wider hover:text-red-400 transition-colors underline underline-offset-4"
                    >
                        Learn More About Our Process
                    </a>
                </div>
            </div>
        </section>
    );
}
