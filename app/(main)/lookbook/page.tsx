"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

// Mock Lookbook with varied aspect ratios
const LOOKBOOK_ITEMS = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2940&auto=format&fit=crop",
        title: "Urban Essentials",
        subtitle: "The Foundation",
        description: "Heavy GSM basics engineered for the everyday disruptor. Built to withstand the city's demands.",
        products: ["Heavyweight Tee", "Cargo Pants"],
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
        title: "Noir Collection",
        subtitle: "Monochromatic",
        description: "Minimalism stripped back to its rawest form. Texture and silhouette take center stage.",
        products: ["Noir Hoodie", "Tactical Vest"],
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1887&auto=format&fit=crop",
        title: "Architectural Fits",
        subtitle: "Structure",
        description: "Where brutalist architecture meets streetwear. Sharp lines and engineered seams.",
        products: ["Structure Jacket", "Wide Trousers"],
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=2944&auto=format&fit=crop",
        title: "Oversized Silhouettes",
        subtitle: "Proportion",
        description: "Redefining the human form through exaggerated volumes and dropped shoulders.",
        products: ["Oversized Crew", "Baggy Denim"],
    },
];

export default function LookbookPage() {
    return (
        <main className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-20">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Volume 01
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter text-center mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Lookbook
                    </h1>
                    <p className="text-center text-zinc-500 max-w-2xl mx-auto text-lg">
                        Visual narratives from the outliers. Explore our latest collections through the lens of disruption.
                    </p>
                </div>

                {/* Editorial Sections */}
                <div className="space-y-32">
                    {LOOKBOOK_ITEMS.map((item, idx) => (
                        <section
                            key={item.id}
                            className={`group grid lg:grid-cols-2 gap-16 items-center ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
                        >
                            {/* Image */}
                            <div className={`relative ${idx % 2 === 1 ? "lg:col-start-2" : ""}`}>
                                {/* Glow effect */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700"
                                    />

                                    {/* Corner accents */}
                                    <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                    <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                    <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-white/30 group-hover:border-red-500 transition-colors" />

                                    {/* Number Badge */}
                                    <div className="absolute top-6 left-6 px-4 py-2 bg-black/80 backdrop-blur border border-white/20">
                                        <span className="text-xs font-mono font-bold text-red-500">
                                            NO.{String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                    <span className="text-sm font-bold tracking-[0.3em] text-red-500 uppercase">
                                        {item.subtitle}
                                    </span>
                                </div>

                                <h2 className="text-5xl md:text-7xl font-heading font-black text-white uppercase tracking-tighter leading-[0.9]">
                                    {item.title}
                                </h2>

                                <p className="text-zinc-400 text-lg leading-relaxed max-w-md border-l-2 border-white/10 pl-6">
                                    {item.description}
                                </p>

                                {/* Product Tags */}
                                <div className="flex flex-wrap gap-3 pt-4">
                                    {item.products.map((product) => (
                                        <span
                                            key={product}
                                            className="px-4 py-2 border border-white/20 bg-white/5 text-xs uppercase tracking-wider text-white"
                                        >
                                            {product}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA - Matching existing pattern */}
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                                >
                                    Shop The Look
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </section>
                    ))}
                </div>

                {/* Premium Divider */}
                <div className="flex items-center justify-center gap-4 py-24 opacity-30">
                    <div className="w-24 h-px bg-gradient-to-r from-transparent to-white" />
                    <Sparkles className="w-5 h-5 text-white" />
                    <div className="w-24 h-px bg-gradient-to-l from-transparent to-white" />
                </div>

                {/* Bottom CTA */}
                <section className="text-center max-w-4xl mx-auto border-2 border-white/10 p-16 bg-zinc-950">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Join The Movement
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Own The Aesthetic
                    </h2>
                    <p className="text-zinc-500 mb-10 text-lg max-w-xl mx-auto">
                        These pieces are limited by design. Once they're gone, they enter the archive forever.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                        >
                            Shop Collection
                            <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/drop-01"
                            className="inline-flex items-center gap-3 px-12 py-5 border-2 border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:border-white hover:bg-white/5 transition-all duration-300"
                        >
                            Explore Drop 01
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
