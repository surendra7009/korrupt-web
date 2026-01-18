"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Sparkles } from "lucide-react";

// Mock Drop 01 Collection
const DROP_COLLECTION = [
    {
        id: 1,
        name: "Heavyweight Noir Tee",
        price: 4500,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2787&auto=format&fit=crop",
        badge: "LIMITED",
        stock: 12,
        rating: 4.9,
    },
    {
        id: 2,
        name: "Oversized Drop Hoodie",
        price: 8900,
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
        badge: "SELLING FAST",
        stock: 3,
        rating: 5.0,
    },
    {
        id: 3,
        name: "Tactical Cargo Noir",
        price: 12400,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2940&auto=format&fit=crop",
        badge: "DROP 01",
        stock: 22,
        rating: 4.8,
    },
    {
        id: 4,
        name: "Signature Emblem Cap",
        price: 3200,
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=2787&auto=format&fit=crop",
        badge: null,
        stock: 35,
        rating: 4.7,
    },
    {
        id: 5,
        name: "Archive Jacket",
        price: 18500,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop",
        badge: "PREMIUM",
        stock: 8,
        rating: 5.0,
    },
    {
        id: 6,
        name: "Heavy Longsleeve",
        price: 6200,
        image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=2944&auto=format&fit=crop",
        badge: "LIMITED",
        stock: 15,
        rating: 4.9,
    },
    {
        id: 7,
        name: "Utility Vest",
        price: 9800,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=2940&auto=format&fit=crop",
        badge: null,
        stock: 18,
        rating: 4.6,
    },
    {
        id: 8,
        name: "Minimal Crewneck",
        price: 5400,
        image: "https://images.unsplash.com/photo-1622445275576-721325763afe?q=80&w=2787&auto=format&fit=crop",
        badge: "DROP 01",
        stock: 15,
        rating: 4.8,
    },
];

function ProductCard({ product }: { product: any }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link
            href={`/product/${product.id}`}
            className="group block relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Glow effect */}
            <div className={`absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl transition-opacity duration-700 ${isHovered ? "opacity-100" : "opacity-0"
                }`} />

            <div className="relative space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className={`object-cover transition-all duration-700 grayscale ${isHovered ? "scale-110 grayscale-0 brightness-110" : "scale-100"
                            }`}
                    />

                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 ${isHovered ? "opacity-80" : "opacity-100"
                        }`} />

                    {/* Badge */}
                    {product.badge && (
                        <div className="absolute top-4 left-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-red-600 blur-md animate-pulse" />
                                <span className="relative px-3 py-1.5 bg-red-600 text-white text-xs font-bold tracking-wider uppercase shadow-2xl border border-red-400/50">
                                    {product.badge}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Rating */}
                    <div className="absolute top-4 right-4">
                        <div className="px-2 py-1 bg-black/80 backdrop-blur-sm border border-white/20 flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                            <span className="text-xs font-mono text-white">{product.rating}</span>
                        </div>
                    </div>

                    {/* Stock counter */}
                    <div className={`absolute bottom-4 left-4 transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}>
                        <div className="px-3 py-1.5 bg-black/90 backdrop-blur-sm border border-white/20">
                            <p className={`text-xs font-mono font-bold ${product.stock < 10 ? "text-red-400" : "text-white"}`}>
                                {product.stock} in stock
                            </p>
                        </div>
                    </div>

                    {/* Quick Shop */}
                    <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                        }`}>
                        <button className="w-full py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-2 border border-white/20">
                            Quick Shop
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Product info */}
                <div className="relative space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-px bg-gradient-to-r from-red-500 to-transparent" />
                        <p className="text-xs text-red-500 font-bold tracking-wider uppercase">
                            DROP 01
                        </p>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white uppercase tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-white transition-all duration-300">
                        {product.name}
                    </h3>
                    <div className="flex items-baseline gap-3">
                        <p className="text-2xl font-mono text-white font-bold">
                            ₹{product.price.toLocaleString()}
                        </p>
                        <span className="text-xs text-zinc-600 uppercase tracking-wider">incl. taxes</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export function DropCollection() {
    return (
        <section id="collection" className="py-32 bg-black relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Full Drop
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Complete Collection
                    </h2>
                    <p className="text-zinc-500">
                        {DROP_COLLECTION.length} exclusive pieces • Limited availability
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {DROP_COLLECTION.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
