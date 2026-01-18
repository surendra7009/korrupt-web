"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import Image from "next/image";
import { Lock, ChevronRight, Package } from "lucide-react";

type CheckoutStep = "details" | "shipping" | "payment";

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, clearCart } = useStore();
    const [step, setStep] = useState<CheckoutStep>("details");

    const [formData, setFormData] = useState({
        email: "",
        phone: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        shippingMethod: "standard",
        paymentMethod: "",
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = formData.shippingMethod === "express" ? 200 : 0;
    const total = subtotal + shipping;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (step === "details" && formData.email && formData.phone) {
            setStep("shipping");
        } else if (step === "shipping" && formData.address && formData.pincode) {
            setStep("payment");
        } else if (step === "payment" && formData.paymentMethod) {
            // Simulate order creation
            const orderId = `KR${Date.now().toString().slice(-8)}`;
            clearCart();
            router.push(`/order-success?orderId=${orderId}`);
        }
    };

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-black pt-24 pb-16">
                <div className="container mx-auto px-6 text-center py-20">
                    <Package className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
                    <p className="text-zinc-500 text-lg mb-8">Your cart is empty</p>
                    <button
                        onClick={() => router.push("/shop")}
                        className="px-8 py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                    >
                        Continue Shopping
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-12 pb-6 border-b border-white/5">
                    <h1 className="text-4xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                        Checkout
                    </h1>

                    {/* Step Indicator */}
                    <div className="flex items-center gap-2 text-xs">
                        <span className={step === "details" ? "text-white font-bold" : "text-zinc-600"}>
                            1. Details
                        </span>
                        <ChevronRight className="w-3 h-3 text-zinc-700" />
                        <span className={step === "shipping" ? "text-white font-bold" : "text-zinc-600"}>
                            2. Shipping
                        </span>
                        <ChevronRight className="w-3 h-3 text-zinc-700" />
                        <span className={step === "payment" ? "text-white font-bold" : "text-zinc-600"}>
                            3. Payment
                        </span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left: Form */}
                    <div>
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Step 1: Details */}
                            {step === "details" && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider">
                                        Contact Information
                                    </h2>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                                placeholder="your@email.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                Phone *
                                            </label>
                                            <input
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Shipping */}
                            {step === "shipping" && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider">
                                        Shipping Address
                                    </h2>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                First Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                Last Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.lastName}
                                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                            Address *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            placeholder="Street address"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                                State *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.state}
                                                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.pincode}
                                            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                            className="w-full px-4 py-3 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            placeholder="400001"
                                        />
                                    </div>

                                    {/* Shipping Method */}
                                    <div className="pt-4">
                                        <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                            Shipping Method
                                        </label>
                                        <div className="space-y-3">
                                            {[
                                                { id: "standard", label: "Standard Delivery (5-7 days)", price: "Free" },
                                                { id: "express", label: "Express Delivery (2-3 days)", price: "₹200" },
                                            ].map((method) => (
                                                <label
                                                    key={method.id}
                                                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${formData.shippingMethod === method.id
                                                            ? "border-white bg-white/5"
                                                            : "border-white/10 hover:border-white/20"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            type="radio"
                                                            name="shipping"
                                                            value={method.id}
                                                            checked={formData.shippingMethod === method.id}
                                                            onChange={(e) =>
                                                                setFormData({ ...formData, shippingMethod: e.target.value })
                                                            }
                                                            className="w-4 h-4"
                                                        />
                                                        <span className="text-sm text-white">{method.label}</span>
                                                    </div>
                                                    <span className="text-sm font-mono text-zinc-400">{method.price}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Payment */}
                            {step === "payment" && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider">
                                        Payment Method
                                    </h2>

                                    <div className="space-y-3">
                                        {[
                                            { id: "upi", label: "UPI (GPay, PhonePe, Paytm)" },
                                            { id: "card", label: "Credit / Debit Card" },
                                            { id: "wallet", label: "Digital Wallet" },
                                            { id: "cod", label: "Cash on Delivery" },
                                        ].map((method) => (
                                            <label
                                                key={method.id}
                                                className={`flex items-center p-4 border cursor-pointer transition-colors ${formData.paymentMethod === method.id
                                                        ? "border-white bg-white/5"
                                                        : "border-white/10 hover:border-white/20"
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    value={method.id}
                                                    checked={formData.paymentMethod === method.id}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, paymentMethod: e.target.value })
                                                    }
                                                    className="w-4 h-4 mr-3"
                                                />
                                                <span className="text-sm text-white">{method.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="flex gap-4">
                                {step !== "details" && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (step === "shipping") setStep("details");
                                            if (step === "payment") setStep("shipping");
                                        }}
                                        className="flex-1 py-4 border border-white/10 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-colors"
                                    >
                                        Back
                                    </button>
                                )}

                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Lock className="w-4 h-4" />
                                    {step === "payment" ? "Place Order" : "Continue"}
                                </button>
                            </div>

                            {step === "payment" && (
                                <p className="text-xs text-zinc-600 text-center">
                                    Secure payments. Limited stock reserved for 10 minutes.
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div>
                        <div className="sticky top-24 space-y-6 border border-white/10 p-6 bg-zinc-950">
                            <h2 className="text-lg font-heading font-bold text-white uppercase tracking-wider border-b border-white/5 pb-4">
                                Order Summary
                            </h2>

                            {/* Cart Items */}
                            <div className="space-y-4 max-h-64 overflow-y-auto">
                                {cart.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                        <div className="relative w-20 h-24 flex-shrink-0 bg-zinc-900">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-sm font-bold text-white">{item.name}</h3>
                                            <p className="text-xs text-zinc-500">Size: {item.size}</p>
                                            <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                                            <p className="text-sm font-mono text-white mt-1">
                                                ₹{(item.price * item.quantity).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 border-t border-white/5 pt-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Subtotal</span>
                                    <span className="text-white font-mono">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Shipping</span>
                                    <span className="text-white font-mono">
                                        {shipping === 0 ? "Free" : `₹${shipping}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-bold border-t border-white/5 pt-3">
                                    <span className="text-white">Total</span>
                                    <span className="text-white font-mono">₹{total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
