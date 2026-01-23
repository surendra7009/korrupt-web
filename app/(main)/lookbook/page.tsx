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
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-20">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Volume 01
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter text-center mb-6">
                        Lookbook
                    </h1>
                    <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg">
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
                                <div className="relative aspect-[4/5] overflow-hidden bg-card border border-border group-hover:border-foreground/30 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover scale-100 group-hover:scale-110 transition-all duration-700"
                                    />

                                    {/* Corner accents */}
                                    <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />

                                    {/* Number Badge */}
                                    <div className="absolute top-6 left-6 px-4 py-2 bg-background/90 backdrop-blur border border-border">
                                        <span className="text-xs font-mono font-bold text-brand">
                                            NO.{String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                                    <span className="text-sm font-bold tracking-[0.3em] text-brand uppercase">
                                        {item.subtitle}
                                    </span>
                                </div>

                                <h2 className="text-5xl md:text-7xl font-heading font-black text-foreground uppercase tracking-tighter leading-[0.9]">
                                    {item.title}
                                </h2>

                                <p className="text-muted-foreground text-lg leading-relaxed max-w-md border-l-2 border-border pl-6">
                                    {item.description}
                                </p>

                                {/* Product Tags */}
                                <div className="flex flex-wrap gap-3 pt-4">
                                    {item.products.map((product) => (
                                        <span
                                            key={product}
                                            className="px-4 py-2 border border-border bg-card text-xs uppercase tracking-wider text-foreground"
                                        >
                                            {product}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA */}
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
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
                    <div className="w-24 h-px bg-gradient-to-r from-transparent to-foreground" />
                    <Sparkles className="w-5 h-5 text-foreground" />
                    <div className="w-24 h-px bg-gradient-to-l from-transparent to-foreground" />
                </div>

                {/* Bottom CTA */}
                <section className="text-center max-w-4xl mx-auto border border-border p-16 bg-card">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Join The Movement
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                        Own The Aesthetic
                    </h2>
                    <p className="text-muted-foreground mb-10 text-lg max-w-xl mx-auto">
                        These pieces are limited by design. Once they're gone, they enter the archive forever.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
                        >
                            Shop Collection
                            <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/drop-01"
                            className="inline-flex items-center gap-3 px-12 py-5 border border-border text-foreground font-bold text-sm tracking-widest uppercase hover:border-foreground hover:bg-card transition-all duration-300"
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
