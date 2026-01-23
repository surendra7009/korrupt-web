"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";

const FEATURED_PRODUCTS = [
    {
        id: 1,
        name: "Heavyweight Hoodie - Noir",
        category: "DROP 01",
        price: "₹8,900",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=2787&auto=format&fit=crop",
        badge: "LIMITED",
        stock: 12,
        rating: 4.9,
    },
    {
        id: 2,
        name: "Tactical Cargo - Shadow",
        category: "ESSENTIALS",
        price: "₹12,400",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=2748&auto=format&fit=crop",
        badge: "EXCLUSIVE",
        stock: 8,
        rating: 5.0,
    },
    {
        id: 3,
        name: "Oversized Heavy Tee",
        category: "DROP 01",
        price: "₹4,500",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2787&auto=format&fit=crop",
        badge: "BESTSELLER",
        stock: 24,
        rating: 4.8,
    },
];

export function FeaturedProducts() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section className="relative py-32 bg-background overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)`
                }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Curated Selection
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter leading-none mb-6">
                        Featured Drops
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Handpicked pieces engineered for those who refuse to blend in
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {FEATURED_PRODUCTS.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="group relative block"
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Product Card */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-card border border-border group-hover:border-foreground/30 transition-all duration-500 shadow-sm group-hover:shadow-xl">
                                {/* Image - No grayscale for clear visibility */}
                                <div
                                    className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ${hoveredId === product.id ? "scale-110" : "scale-100"
                                        }`}
                                    style={{ backgroundImage: `url(${product.image})` }}
                                />

                                {/* Subtle gradient overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent transition-all duration-500 ${hoveredId === product.id ? "opacity-90" : "opacity-60"
                                    }`} />

                                {/* Badge */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1.5 bg-foreground text-background text-xs font-bold tracking-wider uppercase">
                                        {product.badge}
                                    </span>
                                </div>

                                {/* Rating Stars */}
                                <div className="absolute top-4 right-4">
                                    <div className="px-2 py-1 bg-background/90 backdrop-blur-sm border border-border flex items-center gap-1">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                        <span className="text-xs font-mono text-foreground">{product.rating}</span>
                                    </div>
                                </div>

                                {/* Stock Counter */}
                                <div className={`absolute bottom-4 left-4 transition-all duration-500 ${hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                                    }`}>
                                    <div className="px-3 py-1.5 bg-background/90 backdrop-blur-sm border border-border">
                                        <p className={`text-xs font-mono font-bold ${product.stock < 10 ? "text-brand" : "text-foreground"}`}>
                                            Only {product.stock} left
                                        </p>
                                    </div>
                                </div>

                                {/* Quick Shop Button */}
                                <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                                    }`}>
                                    <button className="w-full py-3.5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300 flex items-center justify-center gap-2">
                                        Quick Shop
                                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-px bg-gradient-to-r from-brand to-transparent" />
                                    <p className="text-xs text-brand font-bold tracking-wider uppercase">
                                        {product.category}
                                    </p>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-foreground uppercase tracking-tight group-hover:text-brand transition-colors duration-300">
                                    {product.name}
                                </h3>
                                <div className="flex items-baseline gap-3">
                                    <p className="text-2xl font-mono text-foreground font-bold">
                                        {product.price}
                                    </p>
                                    <span className="text-xs text-muted-foreground uppercase tracking-wider">inclusive of all taxes</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="mt-20 text-center">
                    <Link
                        href="/shop"
                        className="group inline-flex items-center gap-4 px-12 py-5 border border-border text-foreground font-bold text-sm tracking-widest uppercase hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-500 relative overflow-hidden"
                    >
                        <span className="relative z-10">Explore Full Collection</span>
                        <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                {/* Trust Signals */}
                <div className="mt-16 pt-12 border-t border-border flex items-center justify-center gap-12">
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-foreground mb-1">100%</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Authentic</p>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-foreground mb-1">24/7</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Support</p>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-foreground mb-1">FREE</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Shipping</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
