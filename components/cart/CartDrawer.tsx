"use client";

import { useStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Minus, Plus } from "lucide-react";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { cart, removeFromCart, updateQuantity } = useStore();

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Drawer */}
            <div
                className={`fixed right-0 top-0 h-full w-full md:w-[480px] bg-zinc-950 border-l border-white/10 z-50 transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <ShoppingBag className="w-5 h-5 text-white" />
                            <h2 className="text-lg font-heading font-bold text-white uppercase tracking-wider">
                                Cart ({cart.length})
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/5 rounded transition-colors"
                            aria-label="Close cart"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {cart.length === 0 ? (
                            <div className="text-center py-12">
                                <ShoppingBag className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                                <p className="text-zinc-500 text-sm">Your cart is empty</p>
                                <button
                                    onClick={onClose}
                                    className="mt-6 px-6 py-2 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {cart.map((item) => (
                                    <div
                                        key={`${item.id}-${item.size}`}
                                        className="flex gap-4 pb-6 border-b border-white/5"
                                    >
                                        {/* Image */}
                                        <div className="relative w-24 h-32 flex-shrink-0 bg-zinc-900 overflow-hidden">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes="96px"
                                                className="object-cover"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-sm font-bold text-white tracking-wider">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-zinc-500 mt-1">Size: {item.size}</p>
                                                <p className="text-sm text-white font-mono mt-2">
                                                    ₹{item.price.toLocaleString()}
                                                </p>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center gap-3 border border-white/10">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                        className="p-2 hover:bg-white/5 transition-colors"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus className="w-3 h-3 text-white" />
                                                    </button>
                                                    <span className="text-sm font-mono text-white w-8 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                        className="p-2 hover:bg-white/5 transition-colors"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus className="w-3 h-3 text-white" />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => removeFromCart(item.id, item.size)}
                                                    className="text-xs text-zinc-500 hover:text-red-500 transition-colors uppercase tracking-wider"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {cart.length > 0 && (
                        <div className="border-t border-white/10 p-6 space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-zinc-400 uppercase tracking-wider">Subtotal</span>
                                <span className="text-xl font-mono text-white">₹{subtotal.toLocaleString()}</span>
                            </div>

                            <p className="text-xs text-zinc-600 text-center">
                                Shipping calculated at checkout
                            </p>

                            <Link
                                href="/checkout"
                                onClick={onClose}
                                className="block w-full py-4 bg-white text-black text-center font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                            >
                                Secure Checkout
                            </Link>

                            <Link
                                href="/cart"
                                onClick={onClose}
                                className="block w-full py-4 border border-white/10 text-white text-center font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-colors"
                            >
                                View Full Cart
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
