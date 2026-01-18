"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, ChevronDown, Truck, RefreshCcw, Shield, Star, Sparkles, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";

// Mock product data
const PRODUCT = {
    id: 1,
    name: "Heavyweight Hoodie - Noir",
    price: 8900,
    description: "Our flagship piece. A super-heavyweight fleece hoodie designed for a relaxed, oversized fit. Crafted from premium cotton with a dense knit for ultimate warmth and durability. Built to outlast trends and become a staple in your wardrobe.",
    images: [
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=2944&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1578932750355-5eb30ece487a?q=80&w=2940&auto=format&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL"],
    fabric: "100% Heavyweight Cotton Fleece, 500 GSM. Double-layered hood with reinforced drawstrings. Premium ribbed cuffs and hem.",
    fit: "Oversized fit. Model is 6ft wearing size L. Size up for an even more relaxed fit.",
    care: "Cold wash only. Hang dry to maintain shape. Do not bleach or tumble dry.",
    drop: "DROP 01",
    badge: "LIMITED",
    rating: 4.9,
    reviews: 127,
    stock: 12,
};

export default function ProductPage() {
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [accordionOpen, setAccordionOpen] = useState<string | null>("description");

    const { addToCart, addToWishlist, isInWishlist } = useStore();
    const inWishlist = isInWishlist(PRODUCT.id);

    const toggleAccordion = (section: string) => {
        setAccordionOpen(accordionOpen === section ? null : section);
    };

    const handleAddToCart = () => {
        if (!selectedSize) return;

        addToCart({
            id: PRODUCT.id,
            name: PRODUCT.name,
            price: PRODUCT.price,
            image: PRODUCT.images[0],
            size: selectedSize,
        });
    };

    const handleAddToWishlist = () => {
        addToWishlist({
            id: PRODUCT.id,
            name: PRODUCT.name,
            price: PRODUCT.price,
            image: PRODUCT.images[0],
        });
    };

    return (
        <main className="min-h-screen bg-black pt-20 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

            <div className="container mx-auto px-6 py-12 relative z-10">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* Left: Image Gallery */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border-2 border-white/10 group">
                            <Image
                                src={PRODUCT.images[selectedImage]}
                                alt={PRODUCT.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Badge with glow */}
                            {PRODUCT.badge && (
                                <div className="absolute top-6 left-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-red-600 blur-md animate-pulse" />
                                        <span className="relative px-4 py-2 bg-red-600 text-white text-xs font-bold tracking-wider uppercase shadow-2xl border border-red-400/50">
                                            {PRODUCT.badge}
                                        </span>
                                    </div>
                                </div>
                            )}
                            {/* Stock indicator */}
                            <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/90 backdrop-blur-sm border border-white/20">
                                <p className={`text-xs font-mono font-bold ${PRODUCT.stock < 15 ? "text-red-400" : "text-white"}`}>
                                    Only {PRODUCT.stock} left in stock
                                </p>
                            </div>
                        </div>

                        {/* Thumbnail Strip */}
                        <div className="grid grid-cols-3 gap-4">
                            {PRODUCT.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`relative aspect-square overflow-hidden bg-zinc-950 border-2 transition-all duration-300 ${selectedImage === idx
                                            ? "border-white shadow-lg shadow-white/20"
                                            : "border-white/10 hover:border-white/30"
                                        }`}
                                >
                                    <Image src={img} alt={`View ${idx + 1}`} fill sizes="200px" className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div className="space-y-8">
                        {/* Header */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                <span className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase">
                                    {PRODUCT.drop}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tighter leading-none mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                                {PRODUCT.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-950 border border-white/10">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < Math.floor(PRODUCT.rating)
                                                    ? "text-yellow-400 fill-yellow-400"
                                                    : "text-zinc-700"
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-zinc-500">
                                    {PRODUCT.rating} ({PRODUCT.reviews} reviews)
                                </span>
                            </div>

                            <p className="text-3xl md:text-4xl font-mono text-white font-black">
                                ₹{PRODUCT.price.toLocaleString()}
                            </p>
                            <p className="text-xs text-zinc-600 uppercase tracking-wider mt-1">
                                Inclusive of all taxes • Free shipping
                            </p>
                        </div>

                        {/* Size Selector */}
                        <div className="border-t border-white/10 pt-8">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-sm font-bold tracking-[0.2em] text-white uppercase flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-red-500" />
                                    Select Size
                                </span>
                                <Link href="/size-guide" className="text-xs text-zinc-500 underline hover:text-red-500 transition-colors">
                                    Size Guide →
                                </Link>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {PRODUCT.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-4 border-2 text-sm font-bold tracking-wider transition-all duration-300 ${selectedSize === size
                                                ? "bg-white text-black border-white shadow-lg shadow-white/20"
                                                : "bg-transparent text-white border-white/20 hover:border-white/50"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                            <p className="mt-3 text-xs text-zinc-500 italic">{PRODUCT.fit}</p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="space-y-3">
                            <button
                                disabled={!selectedSize}
                                onClick={handleAddToCart}
                                className={`w-full py-5 font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 ${selectedSize
                                        ? "bg-white text-black hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white"
                                        : "bg-zinc-900 text-zinc-700 cursor-not-allowed"
                                    }`}
                            >
                                <ShoppingBag className="w-5 h-5" />
                                {selectedSize ? "Add to Cart" : "Select Size First"}
                            </button>
                            <button
                                onClick={handleAddToWishlist}
                                className={`w-full py-5 border-2 font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 ${inWishlist
                                        ? "border-red-600 bg-red-600/10 text-red-500"
                                        : "border-white/20 text-white hover:border-white hover:bg-white/5"
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${inWishlist ? "fill-red-500" : ""}`} />
                                {inWishlist ? "Saved to Wishlist" : "Add to Wishlist"}
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 py-8 border-y border-white/10">
                            {[
                                { icon: Truck, text: "Free Shipping", sub: "On all orders" },
                                { icon: RefreshCcw, text: "Easy Returns", sub: "30 days policy" },
                                { icon: Shield, text: "Authentic", sub: "100% genuine" },
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center p-4 border border-white/5 bg-zinc-950">
                                    <item.icon className="w-6 h-6 text-red-500 mb-2" strokeWidth={1.5} />
                                    <span className="text-xs text-white font-bold uppercase tracking-wider">{item.text}</span>
                                    <span className="text-[10px] text-zinc-600 mt-1">{item.sub}</span>
                                </div>
                            ))}
                        </div>

                        {/* Accordions */}
                        <div className="space-y-0 border-t border-white/10">
                            {[
                                { id: "description", title: "Description", content: PRODUCT.description },
                                { id: "fabric", title: "Fabric & Build", content: PRODUCT.fabric },
                                { id: "care", title: "Care Instructions", content: PRODUCT.care },
                            ].map((section) => (
                                <div key={section.id} className="border-b border-white/10">
                                    <button
                                        onClick={() => toggleAccordion(section.id)}
                                        className="w-full py-5 flex items-center justify-between text-left group"
                                    >
                                        <span className="text-sm font-bold tracking-wider text-white uppercase group-hover:text-red-500 transition-colors">
                                            {section.title}
                                        </span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-zinc-500 transition-transform ${accordionOpen === section.id ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>
                                    {accordionOpen === section.id && (
                                        <div className="pb-6 text-sm text-zinc-400 leading-relaxed">
                                            {section.content}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
