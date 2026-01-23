"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Heart, User, Menu, X, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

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
            <header className="fixed top-0 left-0 w-full z-50 bg-background/95 backdrop-blur-xl border-b border-border transition-all duration-300">
                {/* Announcement Bar */}
                <div className="bg-foreground py-2">
                    <div className="container mx-auto px-6 flex items-center justify-center gap-2">
                        <Sparkles className="w-3 h-3 text-background animate-pulse" />
                        <p className="text-xs font-bold tracking-widest text-background uppercase">
                            Free Shipping on Orders Over ₹5,000
                        </p>
                        <Sparkles className="w-3 h-3 text-background animate-pulse" />
                    </div>
                </div>

                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Left: Branding */}
                    <div className="flex-1">
                        <Link href="/" className="group flex flex-col hover:opacity-80 transition-opacity">
                            <div className="text-3xl md:text-4xl font-heading font-black tracking-tighter leading-none">
                                <span className="text-foreground group-hover:text-brand transition-colors duration-300">
                                    KORRUPT
                                </span>
                            </div>
                            <div className="text-[8px] md:text-[9px] font-bold tracking-[0.3em] text-muted-foreground uppercase mt-0.5">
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
                                    ? "text-brand hover:text-brand/80"
                                    : "text-foreground hover:text-muted-foreground"
                                    }`}
                            >
                                {item.name}
                                {/* Underline effect */}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${item.highlight ? "bg-brand" : "bg-foreground"
                                    }`} />
                                {/* Highlight badge */}
                                {item.highlight && (
                                    <span className="absolute -top-2 -right-3 w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Right: Icons */}
                    <div className="flex-1 flex justify-end items-center space-x-2 md:space-x-3">
                        {/* Theme Toggle */}
                        <ThemeToggle className="hidden sm:flex" />

                        {/* Search */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Search"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-border transition-all hidden sm:flex"
                        >
                            <Search className="w-5 h-5 text-foreground group-hover:text-brand transition-colors" />
                        </button>

                        {/* Wishlist */}
                        <Link
                            href="/wishlist"
                            aria-label="Wishlist"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-border transition-all hidden sm:flex"
                        >
                            <Heart className="w-5 h-5 text-foreground group-hover:text-brand transition-colors" />
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={() => setCartOpen(true)}
                            aria-label="Cart"
                            className="group relative w-10 h-10 flex items-center justify-center border border-transparent hover:border-border transition-all"
                        >
                            <ShoppingBag className="w-5 h-5 text-foreground group-hover:text-brand transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-brand text-background text-[10px] font-bold rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Account */}
                        <Link
                            href="/account"
                            aria-label="Account"
                            className="group w-10 h-10 flex items-center justify-center border border-transparent hover:border-border transition-all hidden sm:flex"
                        >
                            <User className="w-5 h-5 text-foreground group-hover:text-brand transition-colors" />
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Menu"
                            className="lg:hidden w-10 h-10 flex items-center justify-center border border-border hover:bg-accent transition-all"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5 text-foreground" />
                            ) : (
                                <Menu className="w-5 h-5 text-foreground" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="border-t border-border bg-background">
                        <div className="container mx-auto px-6 py-4">
                            <div className="flex items-center gap-4">
                                <Search className="w-5 h-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    autoFocus
                                    className="flex-1 bg-transparent text-foreground text-lg font-mono focus:outline-none placeholder:text-muted-foreground"
                                />
                                <button
                                    onClick={() => setSearchOpen(false)}
                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-border bg-background">
                        <nav className="container mx-auto px-6 py-8 space-y-6">
                            {navItems.map((item, idx) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block text-2xl font-heading font-black tracking-tight transition-colors ${item.highlight
                                        ? "text-brand hover:text-brand/80"
                                        : "text-foreground hover:text-muted-foreground"
                                        }`}
                                    style={{ animationDelay: `${idx * 50}ms` }}
                                >
                                    <span className="text-xs font-mono text-muted-foreground mr-4">0{idx + 1}</span>
                                    {item.name}
                                </Link>
                            ))}

                            <div className="border-t border-border pt-6 flex items-center gap-6">
                                <ThemeToggle showLabel />
                                <Link
                                    href="/wishlist"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <Heart className="w-5 h-5" />
                                    Wishlist
                                </Link>
                                <Link
                                    href="/account"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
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
