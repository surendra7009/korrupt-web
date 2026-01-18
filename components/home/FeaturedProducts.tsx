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
        <section className="relative py-32 bg-black overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>

            {/* Animated Glow Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Curated Selection
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter leading-none mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Featured Drops
                    </h2>
                    <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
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
                            {/* Glow Effect on Hover */}
                            <div className={`absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl transition-opacity duration-700 ${hoveredId === product.id ? "opacity-100" : "opacity-0"
                                }`} />

                            {/* Product Card */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/10 group-hover:border-white/30 transition-all duration-500">
                                {/* Image */}
                                <div
                                    className={`absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 ${hoveredId === product.id ? "scale-110 grayscale-0 brightness-110" : "scale-100"
                                        }`}
                                    style={{ backgroundImage: `url(${product.image})` }}
                                />

                                {/* Gradient Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-all duration-500 ${hoveredId === product.id ? "opacity-80" : "opacity-100"
                                    }`} />

                                {/* Badge with premium animation */}
                                <div className="absolute top-4 left-4">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-red-600 blur-md animate-pulse" />
                                        <span className="relative px-3 py-1.5 bg-red-600 text-white text-xs font-bold tracking-wider uppercase shadow-2xl border border-red-400/50">
                                            {product.badge}
                                        </span>
                                    </div>
                                </div>

                                {/* Rating Stars */}
                                <div className="absolute top-4 right-4">
                                    <div className="px-2 py-1 bg-black/80 backdrop-blur-sm border border-white/20 flex items-center gap-1">
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                        <span className="text-xs font-mono text-white">{product.rating}</span>
                                    </div>
                                </div>

                                {/* Stock Counter with urgency */}
                                <div className={`absolute bottom-4 left-4 transition-all duration-500 ${hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                                    }`}>
                                    <div className="px-3 py-1.5 bg-black/90 backdrop-blur-sm border border-white/20">
                                        <p className={`text-xs font-mono font-bold ${product.stock < 10 ? "text-red-400" : "text-white"}`}>
                                            Only {product.stock} left
                                        </p>
                                    </div>
                                </div>

                                {/* Quick Shop - Premium Hover Effect */}
                                <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                                    }`}>
                                    <button className="w-full py-3.5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-white/20">
                                        Quick Shop
                                        <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                    <p className="text-xs text-red-500 font-bold tracking-wider uppercase">
                                        {product.category}
                                    </p>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-white transition-all duration-300">
                                    {product.name}
                                </h3>
                                <div className="flex items-baseline gap-3">
                                    <p className="text-2xl font-mono text-white font-bold">
                                        {product.price}
                                    </p>
                                    <span className="text-xs text-zinc-600 uppercase tracking-wider">inclusive of all taxes</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All CTA with Premium Effect */}
                <div className="mt-20 text-center">
                    <Link
                        href="/shop"
                        className="group inline-flex items-center gap-4 px-12 py-5 border-2 border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:border-white hover:bg-white hover:text-black transition-all duration-500 relative overflow-hidden"
                    >
                        <span className="relative z-10">Explore Full Collection</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                {/* Premium Trust Signal */}
                <div className="mt-16 pt-12 border-t border-white/5 flex items-center justify-center gap-12">
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-white mb-1">100%</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Authentic</p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-white mb-1">24/7</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Support</p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="text-center">
                        <p className="text-3xl font-mono font-black text-white mb-1">FREE</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Shipping</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
