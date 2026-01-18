"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { Package, Heart, User, LogOut, ChevronRight, Sparkles, ArrowRight, Star } from "lucide-react";

type Tab = "orders" | "wishlist" | "profile";

// Mock order data
const MOCK_ORDERS = [
    {
        id: "KR20250117",
        date: "2026-01-15",
        status: "Delivered",
        total: 17800,
        items: [
            {
                id: 1,
                name: "Heavyweight Hoodie - Noir",
                size: "L",
                quantity: 2,
                price: 8900,
                image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
            },
        ],
    },
    {
        id: "KR20250110",
        date: "2026-01-10",
        status: "In Transit",
        total: 12400,
        items: [
            {
                id: 3,
                name: "Tactical Cargo Noir",
                size: "M",
                quantity: 1,
                price: 12400,
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2940&auto=format&fit=crop",
            },
        ],
    },
];

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState<Tab>("orders");
    const [hoveredOrder, setHoveredOrder] = useState<string | null>(null);
    const { wishlist, removeFromWishlist } = useStore();

    const tabs = [
        { id: "orders" as Tab, label: "Orders", icon: Package },
        { id: "wishlist" as Tab, label: "Wishlist", icon: Heart },
        { id: "profile" as Tab, label: "Profile", icon: User },
    ];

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
                <div className="mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Personal Dashboard
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter text-center mb-4 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        My Account
                    </h1>
                    <p className="text-center text-zinc-500">Manage your orders, wishlist, and profile settings</p>
                </div>

                <div className="grid lg:grid-cols-4 gap-12">
                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        <nav className="sticky top-24 space-y-3 border-2 border-white/10 p-6 bg-zinc-950">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-4 px-5 py-4 text-left transition-all duration-300 ${activeTab === tab.id
                                            ? "bg-white text-black font-bold shadow-lg shadow-white/20"
                                            : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/20"
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" strokeWidth={activeTab === tab.id ? 2.5 : 1.5} />
                                    <span className="text-sm tracking-wider uppercase">{tab.label}</span>
                                </button>
                            ))}

                            <div className="border-t-2 border-white/10 pt-6 mt-6">
                                <button className="w-full flex items-center gap-4 px-5 py-4 text-left text-zinc-600 hover:text-red-500 hover:bg-red-600/10 border border-transparent hover:border-red-600/50 transition-all">
                                    <LogOut className="w-5 h-5" />
                                    <span className="text-sm tracking-wider uppercase">Logout</span>
                                </button>
                            </div>
                        </nav>
                    </aside>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        {/* Orders Tab */}
                        {activeTab === "orders" && (
                            <div className="space-y-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                    <h2 className="text-3xl font-heading font-black text-white uppercase tracking-tighter">
                                        Order History
                                    </h2>
                                </div>

                                {MOCK_ORDERS.length === 0 ? (
                                    <div className="text-center py-20 border-2 border-white/10 bg-zinc-950">
                                        <div className="relative inline-block mb-6">
                                            <div className="absolute inset-0 bg-zinc-700 blur-xl opacity-50" />
                                            <Package className="w-16 h-16 text-zinc-800 relative z-10" />
                                        </div>
                                        <p className="text-zinc-500 text-lg mb-8">No orders yet</p>
                                        <Link
                                            href="/shop"
                                            className="inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                                        >
                                            Start Shopping
                                            <ArrowRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {MOCK_ORDERS.map((order) => (
                                            <div
                                                key={order.id}
                                                className="relative border-2 border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 hover:border-white/30 transition-all duration-300 group"
                                                onMouseEnter={() => setHoveredOrder(order.id)}
                                                onMouseLeave={() => setHoveredOrder(null)}
                                            >
                                                {/* Glow effect */}
                                                <div className={`absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-2xl transition-opacity duration-700 ${hoveredOrder === order.id ? "opacity-100" : "opacity-0"
                                                    }`} />

                                                {/* Order Header */}
                                                <div className="relative flex items-center justify-between pb-6 mb-6 border-b-2 border-white/10">
                                                    <div>
                                                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Order ID</p>
                                                        <p className="text-2xl font-mono text-white font-black">{order.id}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Status</p>
                                                        <div className="relative inline-block">
                                                            {order.status === "Delivered" && (
                                                                <div className="absolute inset-0 bg-green-500 blur-md animate-pulse" />
                                                            )}
                                                            <span className={`relative px-4 py-2 text-sm font-bold uppercase tracking-wider ${order.status === "Delivered"
                                                                    ? "bg-green-600 text-white border border-green-400/50"
                                                                    : "bg-yellow-600 text-white border border-yellow-400/50"
                                                                }`}>
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Order Items */}
                                                <div className="relative space-y-6 mb-6">
                                                    {order.items.map((item) => (
                                                        <div key={item.id} className="flex gap-6">
                                                            <div className="relative w-24 h-32 flex-shrink-0 bg-black overflow-hidden border-2 border-white/10">
                                                                <Image
                                                                    src={item.image}
                                                                    alt={item.name}
                                                                    fill
                                                                    sizes="96px"
                                                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                                                />
                                                            </div>
                                                            <div className="flex-1">
                                                                <h3 className="text-lg font-heading font-bold text-white uppercase tracking-tight mb-2">
                                                                    {item.name}
                                                                </h3>
                                                                <div className="flex items-center gap-3 mb-3">
                                                                    <span className="text-xs text-zinc-600 uppercase">Size:</span>
                                                                    <span className="text-sm font-mono text-white px-2 py-1 bg-black border border-white/20">{item.size}</span>
                                                                    <span className="text-xs text-zinc-600">|</span>
                                                                    <span className="text-xs text-zinc-600 uppercase">Qty:</span>
                                                                    <span className="text-sm font-mono text-white">{item.quantity}</span>
                                                                </div>
                                                                <p className="text-2xl font-mono text-white font-bold">
                                                                    ₹{(item.price * item.quantity).toLocaleString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Order Footer */}
                                                <div className="relative flex items-center justify-between pt-6 border-t-2 border-white/10">
                                                    <div className="text-sm text-zinc-500">
                                                        Ordered on <span className="text-white font-mono">{new Date(order.date).toLocaleDateString("en-IN", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric"
                                                        })}</span>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Amount</p>
                                                        <p className="text-3xl font-mono text-white font-black">₹{order.total.toLocaleString()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Wishlist Tab */}
                        {activeTab === "wishlist" && (
                            <div className="space-y-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                    <h2 className="text-3xl font-heading font-black text-white uppercase tracking-tighter">
                                        My Wishlist
                                    </h2>
                                </div>

                                {wishlist.length === 0 ? (
                                    <div className="text-center py-20 border-2 border-white/10 bg-zinc-950">
                                        <div className="relative inline-block mb-6">
                                            <div className="absolute inset-0 bg-red-500 blur-xl opacity-30" />
                                            <Heart className="w-16 h-16 text-red-900 relative z-10" />
                                        </div>
                                        <p className="text-zinc-500 text-lg mb-8">No items in wishlist yet</p>
                                        <Link
                                            href="/shop"
                                            className="inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                                        >
                                            Browse Products
                                            <ArrowRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {wishlist.map((item) => (
                                            <div key={item.id} className="group relative space-y-4">
                                                {/* Glow effect */}
                                                <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border-2 border-white/10 group-hover:border-white/30 transition-all">
                                                    <Link href={`/product/${item.id}`}>
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                            className="object-cover transition-all duration-700 grayscale group-hover:scale-110 group-hover:grayscale-0"
                                                        />
                                                    </Link>

                                                    {/* Action buttons */}
                                                    <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black via-black/90 to-transparent space-y-3">
                                                        <Link
                                                            href={`/product/${item.id}`}
                                                            className="block w-full py-3 bg-white text-black text-center text-sm font-bold tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                                                        >
                                                            View Product
                                                        </Link>
                                                        <button
                                                            onClick={() => removeFromWishlist(item.id)}
                                                            className="block w-full py-3 border-2 border-white/20 text-white text-center text-sm font-bold tracking-widest uppercase hover:bg-red-600/20 hover:border-red-500 transition-all"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="relative space-y-2">
                                                    <Link href={`/product/${item.id}`}>
                                                        <h3 className="text-lg font-heading font-bold text-white uppercase tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-white transition-all">
                                                            {item.name}
                                                        </h3>
                                                    </Link>
                                                    <p className="text-2xl font-mono text-white font-bold">₹{item.price.toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Profile Tab */}
                        {activeTab === "profile" && (
                            <div className="space-y-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                    <h2 className="text-3xl font-heading font-black text-white uppercase tracking-tighter">
                                        Profile Settings
                                    </h2>
                                </div>

                                <div className="border-2 border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 space-y-8">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3 flex items-center gap-2">
                                                <Star className="w-3 h-3 text-red-500" />
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                defaultValue="John"
                                                className="w-full px-5 py-4 bg-black border-2 border-white/20 text-white font-mono focus:border-white focus:outline-none transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3 flex items-center gap-2">
                                                <Star className="w-3 h-3 text-red-500" />
                                                Last Name
                                            </label>
                                            <input
                                                type="text"
                                                defaultValue="Doe"
                                                className="w-full px-5 py-4 bg-black border-2 border-white/20 text-white font-mono focus:border-white focus:outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3 flex items-center gap-2">
                                            <Star className="w-3 h-3 text-red-500" />
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            defaultValue="john@example.com"
                                            className="w-full px-5 py-4 bg-black border-2 border-white/20 text-white font-mono focus:border-white focus:outline-none transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3 flex items-center gap-2">
                                            <Star className="w-3 h-3 text-red-500" />
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            defaultValue="+91 98765 43210"
                                            className="w-full px-5 py-4 bg-black border-2 border-white/20 text-white font-mono focus:border-white focus:outline-none transition-all"
                                        />
                                    </div>

                                    <button className="px-12 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center gap-3">
                                        Save Changes
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Quick Links */}
                                <div className="border-2 border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 space-y-6">
                                    <h3 className="text-2xl font-heading font-black text-white uppercase tracking-tighter">
                                        Quick Links
                                    </h3>

                                    <div className="space-y-3">
                                        {[
                                            { label: "Size Guide", href: "/size-guide" },
                                            { label: "Shipping & Returns", href: "/shipping-returns" },
                                            { label: "Contact Support", href: "/contact" },
                                        ].map((link) => (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className="flex items-center justify-between p-5 border-2 border-white/10 hover:border-white/30 bg-black hover:bg-white/5 transition-all group"
                                            >
                                                <span className="text-sm text-zinc-400 group-hover:text-white transition-colors uppercase tracking-wider font-bold">
                                                    {link.label}
                                                </span>
                                                <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
