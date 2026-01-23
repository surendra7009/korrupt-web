"use client";

import { useStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck, Shield, Sparkles } from "lucide-react";

export default function CartPage() {
    const router = useRouter();
    const { cart, removeFromCart, updateQuantity, clearCart } = useStore();

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 0; // Free shipping
    const total = subtotal + shipping;

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
                <div className="container mx-auto px-6 text-center py-20 relative z-10">
                    <div className="max-w-2xl mx-auto border border-border p-16 bg-card">
                        <div className="relative inline-block mb-8">
                            <ShoppingBag className="w-24 h-24 text-muted-foreground relative z-10 mx-auto" strokeWidth={1} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                            Your Cart is Empty
                        </h1>
                        <p className="text-muted-foreground mb-10 text-lg">
                            Start building your collection of premium streetwear
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
                        >
                            Explore Collection
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Your Selection
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter text-center mb-4">
                        Shopping Cart
                    </h1>
                    <p className="text-center text-muted-foreground">
                        {cart.length} {cart.length === 1 ? 'item' : 'items'} • {cart.reduce((sum, item) => sum + item.quantity, 0)} total pieces
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div
                                key={`${item.id}-${item.size}`}
                                className="group relative flex gap-6 p-6 border border-border bg-card hover:border-foreground/30 transition-all duration-300"
                            >
                                {/* Image */}
                                <div className="relative w-32 h-40 flex-shrink-0 bg-background overflow-hidden border border-border">
                                    <Link href={`/product/${item.id}`}>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="128px"
                                            className="object-cover group-hover:scale-110 transition-all duration-500"
                                        />
                                    </Link>
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between mb-3">
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="text-lg font-heading font-bold text-foreground uppercase tracking-tight hover:text-brand transition-all">
                                                    {item.name}
                                                </h3>
                                            </Link>
                                            <button
                                                onClick={() => removeFromCart(item.id, item.size)}
                                                className="p-2 hover:bg-brand/10 border border-transparent hover:border-brand/50 transition-all"
                                                aria-label="Remove item"
                                            >
                                                <X className="w-5 h-5 text-muted-foreground hover:text-brand transition-colors" />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-xs text-muted-foreground uppercase tracking-wider">Size:</span>
                                            <span className="text-sm font-mono text-foreground px-2 py-1 bg-background border border-border">{item.size}</span>
                                        </div>

                                        <p className="text-2xl font-mono text-foreground font-bold">
                                            ₹{item.price.toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-6 mt-4">
                                        <div className="flex items-center border border-border">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                className="p-3 hover:bg-foreground hover:text-background transition-all text-foreground"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="px-8 text-foreground font-mono font-bold">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                className="p-3 hover:bg-foreground hover:text-background transition-all text-foreground"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="text-sm text-muted-foreground">
                                            Subtotal: <span className="text-foreground font-mono font-bold text-lg ml-2">₹{(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart */}
                        <div className="pt-6 flex items-center justify-between border-t border-border">
                            <button
                                onClick={clearCart}
                                className="flex items-center gap-2 px-6 py-3 text-sm text-muted-foreground hover:text-brand hover:bg-brand/10 border border-transparent hover:border-brand/50 transition-all uppercase tracking-wider"
                            >
                                <X className="w-4 h-4" />
                                Clear Cart
                            </button>
                            <Link
                                href="/shop"
                                className="flex items-center gap-2 px-6 py-3 text-sm text-muted-foreground hover:text-foreground border border-border hover:border-foreground transition-all uppercase tracking-wider"
                            >
                                Continue Shopping
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 border border-border bg-card p-8 space-y-8">
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tighter border-b border-border pb-6">
                                Order Summary
                            </h2>

                            {/* Totals */}
                            <div className="space-y-5">
                                <div className="flex justify-between text-base">
                                    <span className="text-muted-foreground uppercase tracking-wider text-sm">Subtotal</span>
                                    <span className="text-foreground font-mono font-bold text-lg">₹{subtotal.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between items-center text-base pb-5 border-b border-border">
                                    <span className="text-muted-foreground uppercase tracking-wider text-sm">Shipping</span>
                                    <div className="text-right">
                                        <span className="text-green-600 font-bold text-sm uppercase tracking-wider">FREE</span>
                                        <p className="text-xs text-muted-foreground mt-1">On all orders</p>
                                    </div>
                                </div>

                                <div className="flex justify-between text-xl font-bold pt-4">
                                    <span className="text-foreground uppercase tracking-wider">Total</span>
                                    <span className="text-foreground font-mono text-3xl">₹{total.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-muted-foreground text-center">Inclusive of all taxes</p>
                            </div>

                            {/* Checkout Button */}
                            <button
                                onClick={() => router.push('/checkout')}
                                className="w-full py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300 flex items-center justify-center gap-3 group"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                            </button>

                            {/* Trust Badges */}
                            <div className="border-t border-border pt-8 space-y-4">
                                <div className="flex items-start gap-3 p-3 bg-background border border-border">
                                    <Truck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-foreground font-bold uppercase tracking-wider">Free Express Shipping</p>
                                        <p className="text-xs text-muted-foreground mt-1">Delivery in 5-7 business days</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-background border border-border">
                                    <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-foreground font-bold uppercase tracking-wider">Secure Checkout</p>
                                        <p className="text-xs text-muted-foreground mt-1">100% encrypted & protected</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
