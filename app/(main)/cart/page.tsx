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
            <main className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                    }} />
                </div>

                <div className="container mx-auto px-6 text-center py-20 relative z-10">
                    <div className="max-w-2xl mx-auto border-2 border-white/10 p-16 bg-zinc-950">
                        <div className="relative inline-block mb-8">
                            <div className="absolute inset-0 bg-zinc-700 blur-2xl opacity-50" />
                            <ShoppingBag className="w-24 h-24 text-zinc-700 relative z-10 mx-auto" strokeWidth={1} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                            Your Cart is Empty
                        </h1>
                        <p className="text-zinc-500 mb-10 text-lg">
                            Start building your collection of premium streetwear
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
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
                            Your Selection
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter text-center mb-4 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Shopping Cart
                    </h1>
                    <p className="text-center text-zinc-500">
                        {cart.length} {cart.length === 1 ? 'item' : 'items'} • {cart.reduce((sum, item) => sum + item.quantity, 0)} total pieces
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div
                                key={`${item.id}-${item.size}`}
                                className="group relative flex gap-6 p-6 border-2 border-white/10 bg-zinc-950 hover:border-white/30 transition-all duration-300"
                            >
                                {/* Image */}
                                <div className="relative w-32 h-40 flex-shrink-0 bg-black overflow-hidden border border-white/10">
                                    <Link href={`/product/${item.id}`}>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="128px"
                                            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                                        />
                                    </Link>
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between mb-3">
                                            <Link href={`/product/${item.id}`}>
                                                <h3 className="text-lg font-heading font-bold text-white uppercase tracking-tight hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-red-500 hover:to-white transition-all">
                                                    {item.name}
                                                </h3>
                                            </Link>
                                            <button
                                                onClick={() => removeFromCart(item.id, item.size)}
                                                className="p-2 hover:bg-red-600/20 border border-transparent hover:border-red-600/50 transition-all"
                                                aria-label="Remove item"
                                            >
                                                <X className="w-5 h-5 text-zinc-500 hover:text-red-500 transition-colors" />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-xs text-zinc-600 uppercase tracking-wider">Size:</span>
                                            <span className="text-sm font-mono text-white px-2 py-1 bg-black border border-white/20">{item.size}</span>
                                        </div>

                                        <p className="text-2xl font-mono text-white font-bold">
                                            ₹{item.price.toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-6 mt-4">
                                        <div className="flex items-center border-2 border-white/20">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                className="p-3 hover:bg-white hover:text-black transition-all"
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="px-8 text-white font-mono font-bold">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                className="p-3 hover:bg-white hover:text-black transition-all"
                                                aria-label="Increase quantity"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="text-sm text-zinc-500">
                                            Subtotal: <span className="text-white font-mono font-bold text-lg ml-2">₹{(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart */}
                        <div className="pt-6 flex items-center justify-between border-t border-white/10">
                            <button
                                onClick={clearCart}
                                className="flex items-center gap-2 px-6 py-3 text-sm text-zinc-500 hover:text-red-500 hover:bg-red-600/10 border border-transparent hover:border-red-600/50 transition-all uppercase tracking-wider"
                            >
                                <X className="w-4 h-4" />
                                Clear Cart
                            </button>
                            <Link
                                href="/shop"
                                className="flex items-center gap-2 px-6 py-3 text-sm text-zinc-400 hover:text-white border border-white/20 hover:border-white transition-all uppercase tracking-wider"
                            >
                                Continue Shopping
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 border-2 border-white/20 bg-gradient-to-br from-zinc-950 to-black p-8 space-y-8">
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tighter border-b-2 border-white/10 pb-6">
                                Order Summary
                            </h2>

                            {/* Totals */}
                            <div className="space-y-5">
                                <div className="flex justify-between text-base">
                                    <span className="text-zinc-400 uppercase tracking-wider text-sm">Subtotal</span>
                                    <span className="text-white font-mono font-bold text-lg">₹{subtotal.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between items-center text-base pb-5 border-b border-white/10">
                                    <span className="text-zinc-400 uppercase tracking-wider text-sm">Shipping</span>
                                    <div className="text-right">
                                        <span className="text-green-500 font-bold text-sm uppercase tracking-wider">FREE</span>
                                        <p className="text-xs text-zinc-600 mt-1">On all orders</p>
                                    </div>
                                </div>

                                <div className="flex justify-between text-xl font-bold pt-4">
                                    <span className="text-white uppercase tracking-wider">Total</span>
                                    <span className="text-white font-mono text-3xl">₹{total.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-zinc-600 text-center">Inclusive of all taxes</p>
                            </div>

                            {/* Checkout Button */}
                            <button
                                onClick={() => router.push('/checkout')}
                                className="w-full py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-3 group"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                            </button>

                            {/* Trust Badges */}
                            <div className="border-t-2 border-white/10 pt-8 space-y-4">
                                <div className="flex items-start gap-3 p-3 bg-black/50 border border-white/10">
                                    <Truck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-white font-bold uppercase tracking-wider">Free Express Shipping</p>
                                        <p className="text-xs text-zinc-600 mt-1">Delivery in 5-7 business days</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-black/50 border border-white/10">
                                    <Shield className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs text-white font-bold uppercase tracking-wider">Secure Checkout</p>
                                        <p className="text-xs text-zinc-600 mt-1">100% encrypted & protected</p>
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
