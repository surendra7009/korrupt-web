"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal, X, ArrowRight, Star, Sparkles } from "lucide-react";

// Mock Products (extended)
const ALL_PRODUCTS = [
    {
        id: 1,
        name: "Heavyweight Noir Tee",
        price: 4500,
        category: "TEES",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2787&auto=format&fit=crop",
        badge: "LIMITED",
        drop: "DROP 01",
        size: ["S", "M", "L", "XL"],
        rating: 4.9,
        stock: 15,
    },
    {
        id: 2,
        name: "Oversized Drop Hoodie",
        price: 8900,
        category: "HOODIES",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
        badge: "SELLING FAST",
        drop: "DROP 01",
        size: ["M", "L", "XL"],
        rating: 5.0,
        stock: 8,
    },
    {
        id: 3,
        name: "Tactical Cargo Noir",
        price: 12400,
        category: "PANTS",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2940&auto=format&fit=crop",
        badge: null,
        drop: "DROP 01",
        size: ["S", "M", "L", "XL", "XXL"],
        rating: 4.8,
        stock: 22,
    },
    {
        id: 4,
        name: "Signature Emblem Cap",
        price: 3200,
        category: "ACCESSORIES",
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=2787&auto=format&fit=crop",
        badge: null,
        drop: "DROP 01",
        size: ["ONE SIZE"],
        rating: 4.7,
        stock: 35,
    },
    {
        id: 5,
        name: "Archive Jacket",
        price: 18500,
        category: "OUTERWEAR",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop",
        badge: "PREMIUM",
        drop: "DROP 01",
        size: ["M", "L", "XL"],
        rating: 5.0,
        stock: 6,
    },
    {
        id: 6,
        name: "Heavy Longsleeve",
        price: 6200,
        category: "TEES",
        image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=2944&auto=format&fit=crop",
        badge: "LIMITED",
        drop: "DROP 01",
        size: ["S", "M", "L", "XL"],
        rating: 4.9,
        stock: 12,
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
            {/* Glow effect on hover */}
            <div className={`absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl transition-opacity duration-700 ${isHovered ? "opacity-100" : "opacity-0"
                }`} />

            <div className="relative space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/10 group-hover:border-white/30 transition-all duration-500">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

                    {/* Quick view */}
                    <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                        }`}>
                        <button className="w-full py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-2 border border-white/20">
                            View Product
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Product info */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-px bg-gradient-to-r from-red-500 to-transparent" />
                        <p className="text-xs text-red-500 font-bold tracking-wider uppercase">
                            {product.drop}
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

export default function ShopPage() {
    const [filterOpen, setFilterOpen] = useState(false);
    const [sortBy, setSortBy] = useState("newest");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    // Apply filters and sorting
    let filteredProducts = [...ALL_PRODUCTS];

    if (selectedCategory) {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <main className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Full Collection
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter text-center mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Shop All
                    </h1>
                    <p className="text-center text-zinc-500">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'} available
                    </p>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between mb-12 pb-6 border-b border-white/10">
                    <button
                        onClick={() => setFilterOpen(!filterOpen)}
                        className="flex items-center gap-2 px-6 py-3 border-2 border-white/20 text-white text-sm font-bold tracking-wider uppercase hover:border-white hover:bg-white hover:text-black transition-all duration-300"
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        Filters
                        {selectedCategory && <span className="ml-2 px-2 py-0.5 bg-red-600 text-xs">1</span>}
                    </button>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-6 py-3 bg-zinc-950 border-2 border-white/20 text-white text-sm font-bold tracking-wider uppercase focus:outline-none focus:border-white transition-all"
                    >
                        <option value="newest">Newest First</option>
                        <option value="price-high">Price: High → Low</option>
                        <option value="price-low">Price: Low → High</option>
                    </select>
                </div>

                <div className="flex gap-12">
                    {/* Filter Sidebar */}
                    <aside className={`${filterOpen ? 'block' : 'hidden'} md:block w-64 flex-shrink-0`}>
                        <div className="sticky top-24 space-y-8 border border-white/10 p-6 bg-zinc-950">
                            <div>
                                <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase mb-6 flex items-center gap-2">
                                    <div className="w-4 h-px bg-red-500" />
                                    Category
                                </h3>
                                <div className="space-y-2">
                                    {["TEES", "HOODIES", "PANTS", "OUTERWEAR", "ACCESSORIES"].map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                            className={`block w-full text-left px-4 py-3 text-sm tracking-wider transition-all duration-300 ${selectedCategory === cat
                                                    ? "bg-white text-black font-bold"
                                                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {selectedCategory && (
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className="flex items-center gap-2 text-sm text-zinc-500 hover:text-red-500 transition-colors w-full justify-center py-2 border border-white/10 hover:border-red-500/50"
                                >
                                    <X className="w-4 h-4" />
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 border border-white/5 bg-zinc-950">
                                <p className="text-zinc-500 text-lg">No products match your filters</p>
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className="mt-6 px-8 py-3 border border-white/20 text-white text-sm font-bold tracking-wider uppercase hover:bg-white hover:text-black transition-all"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
