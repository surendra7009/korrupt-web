"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Heart, User, Menu, X, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { CartDrawer } from "@/components/cart/CartDrawer";

export function Header() {
    const [cartOpen, setCartOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const cart = useStore((state) => state.cart);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const navItems = [
        { name: "HOME", href: "/" },
        { name: "SHOP", href: "/shop" },
        { name: "DROP 01", href: "/drop-01", highlight: true },
        { name: "LOOKBOOK", href: "/lookbook" },
        { name: "ABOUT", href: "/about" },
    ];

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b-2 border-white/5 transition-all duration-300">
                {/* Announcement Bar */}
                <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-600 py-2">
                    <div className="container mx-auto px-6 flex items-center justify-center gap-2">
                        <Sparkles className="w-3 h-3 text-white animate-pulse" />
                        <p className="text-xs font-bold tracking-widest text-white uppercase">
                            Free Shipping on Orders Over ₹5,000
                        </p>
                        <Sparkles className="w-3 h-3 text-white animate-pulse" />
                    </div>
                </div>

                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Left: Branding */}
                    <div className="flex-1">
                        <Link href="/" className="group flex flex-col hover:opacity-80 transition-opacity">
                            <div className="text-3xl md:text-4xl font-heading font-black tracking-tighter leading-none">
                                <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent group-hover:from-red-500 group-hover:via-white group-hover:to-red-500 transition-all duration-500">
                                    KORRUPT
                                </span>
                            </div>
                            <div className="text-[8px] md:text-[9px] font-bold tracking-[0.3em] text-zinc-500 uppercase mt-0.5">
                                Built to Disrupt
                            </div>
                        </Link>
                    </div>

                    {/* Center: Desktop Navigation */}
                    <nav className="hidden lg:flex flex-1 justify-center space-x-10">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`group relative text-sm font-bold tracking-widest transition-colors ${item.highlight
                                        ? "text-red-500 hover:text-red-400"
                                        : "text-white hover:text-zinc-400"
                                    }`}
                            >
                                {item.name}
                                {/* Underline effect */}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${item.highlight ? "bg-red-500" : "bg-white"
                                    }`} />
                                {/* Highlight badge */}
                                {item.highlight && (
                                    <span className="absolute -top-2 -right-3 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Right: Icons */}
                    <div className="flex-1 flex justify-end items-center space-x-2 md:space-x-4">
                        {/* Search */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Search"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-white/20 transition-all hidden sm:flex"
                        >
                            <Search className="w-5 h-5 text-white group-hover:text-red-500 transition-colors" />
                        </button>

                        {/* Wishlist */}
                        <Link
                            href="/wishlist"
                            aria-label="Wishlist"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-white/20 transition-all hidden sm:flex"
                        >
                            <Heart className="w-5 h-5 text-white group-hover:text-red-500 transition-colors" />
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={() => setCartOpen(true)}
                            aria-label="Cart"
                            className="group relative w-10 h-10 flex items-center justify-center border border-transparent hover:border-white/20 transition-all"
                        >
                            <ShoppingBag className="w-5 h-5 text-white group-hover:text-red-500 transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-red-600 text-white text-[10px] font-bold rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Account */}
                        <Link
                            href="/account"
                            aria-label="Account"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-white/20 transition-all hidden sm:flex"
                        >
                            <User className="w-5 h-5 text-white group-hover:text-red-500 transition-colors" />
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Menu"
                            className="lg:hidden w-10 h-10 flex items-center justify-center border border-white/20 hover:bg-white/5 transition-all"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5 text-white" />
                            ) : (
                                <Menu className="w-5 h-5 text-white" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="border-t border-white/5 bg-black">
                        <div className="container mx-auto px-6 py-4">
                            <div className="flex items-center gap-4">
                                <Search className="w-5 h-5 text-zinc-500" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    autoFocus
                                    className="flex-1 bg-transparent text-white text-lg font-mono focus:outline-none placeholder:text-zinc-600"
                                />
                                <button
                                    onClick={() => setSearchOpen(false)}
                                    className="text-zinc-500 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t-2 border-white/10 bg-black">
                        <nav className="container mx-auto px-6 py-8 space-y-6">
                            {navItems.map((item, idx) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block text-2xl font-heading font-black tracking-tight transition-colors ${item.highlight
                                            ? "text-red-500 hover:text-red-400"
                                            : "text-white hover:text-zinc-400"
                                        }`}
                                    style={{ animationDelay: `${idx * 50}ms` }}
                                >
                                    <span className="text-xs font-mono text-zinc-600 mr-4">0{idx + 1}</span>
                                    {item.name}
                                </Link>
                            ))}

                            <div className="border-t-2 border-white/10 pt-6 flex items-center gap-6">
                                <Link
                                    href="/wishlist"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 text-sm text-zinc-400 hover:text-white transition-colors"
                                >
                                    <Heart className="w-5 h-5" />
                                    Wishlist
                                </Link>
                                <Link
                                    href="/account"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 text-sm text-zinc-400 hover:text-white transition-colors"
                                >
                                    <User className="w-5 h-5" />
                                    Account
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            {/* Cart Drawer */}
            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        </>
    );
}
