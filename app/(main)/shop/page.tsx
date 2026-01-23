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
            <div className="relative space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-card border border-border group-hover:border-foreground/30 transition-all duration-500 shadow-sm group-hover:shadow-xl">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover transition-all duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
                    />

                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent transition-opacity duration-500 ${isHovered ? "opacity-90" : "opacity-60"}`} />

                    {/* Badge */}
                    {product.badge && (
                        <div className="absolute top-4 left-4">
                            <span className="px-3 py-1.5 bg-foreground text-background text-xs font-bold tracking-wider uppercase">
                                {product.badge}
                            </span>
                        </div>
                    )}

                    {/* Rating */}
                    <div className="absolute top-4 right-4">
                        <div className="px-2 py-1 bg-background/90 backdrop-blur-sm border border-border flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="text-xs font-mono text-foreground">{product.rating}</span>
                        </div>
                    </div>

                    {/* Stock counter */}
                    <div className={`absolute bottom-4 left-4 transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                        <div className="px-3 py-1.5 bg-background/90 backdrop-blur-sm border border-border">
                            <p className={`text-xs font-mono font-bold ${product.stock < 10 ? "text-brand" : "text-foreground"}`}>
                                {product.stock} in stock
                            </p>
                        </div>
                    </div>

                    {/* Quick view */}
                    <div className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}>
                        <button className="w-full py-3 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300 flex items-center justify-center gap-2">
                            View Product
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Product info */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-px bg-gradient-to-r from-brand to-transparent" />
                        <p className="text-xs text-brand font-bold tracking-wider uppercase">
                            {product.drop}
                        </p>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-foreground uppercase tracking-tight group-hover:text-brand transition-colors duration-300">
                        {product.name}
                    </h3>
                    <div className="flex items-baseline gap-3">
                        <p className="text-2xl font-mono text-foreground font-bold">
                            ₹{product.price.toLocaleString()}
                        </p>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">incl. taxes</span>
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
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Full Collection
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter text-center mb-6">
                        Shop All
                    </h1>
                    <p className="text-center text-muted-foreground">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'} available
                    </p>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between mb-12 pb-6 border-b border-border">
                    <button
                        onClick={() => setFilterOpen(!filterOpen)}
                        className="flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-bold tracking-wider uppercase hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        Filters
                        {selectedCategory && <span className="ml-2 px-2 py-0.5 bg-brand text-background text-xs">1</span>}
                    </button>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-6 py-3 bg-card border border-border text-foreground text-sm font-bold tracking-wider uppercase focus:outline-none focus:border-foreground transition-all"
                    >
                        <option value="newest">Newest First</option>
                        <option value="price-high">Price: High → Low</option>
                        <option value="price-low">Price: Low → High</option>
                    </select>
                </div>

                <div className="flex gap-12">
                    {/* Filter Sidebar */}
                    <aside className={`${filterOpen ? 'block' : 'hidden'} md:block w-64 flex-shrink-0`}>
                        <div className="sticky top-24 space-y-8 border border-border p-6 bg-card">
                            <div>
                                <h3 className="text-xs font-bold tracking-[0.2em] text-foreground uppercase mb-6 flex items-center gap-2">
                                    <div className="w-4 h-px bg-brand" />
                                    Category
                                </h3>
                                <div className="space-y-2">
                                    {["TEES", "HOODIES", "PANTS", "OUTERWEAR", "ACCESSORIES"].map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                            className={`block w-full text-left px-4 py-3 text-sm tracking-wider transition-all duration-300 ${selectedCategory === cat
                                                ? "bg-foreground text-background font-bold"
                                                : "text-muted-foreground hover:text-foreground hover:bg-card"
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
                                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors w-full justify-center py-2 border border-border hover:border-brand/50"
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
                            <div className="text-center py-20 border border-border bg-card">
                                <p className="text-muted-foreground text-lg">No products match your filters</p>
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className="mt-6 px-8 py-3 border border-border text-foreground text-sm font-bold tracking-wider uppercase hover:bg-foreground hover:text-background transition-all"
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
