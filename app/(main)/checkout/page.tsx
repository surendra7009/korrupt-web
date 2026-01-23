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
            const orderId = `KR${Date.now().toString().slice(-8)}`;
            clearCart();
            router.push(`/order-success?orderId=${orderId}`);
        }
    };

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-background pt-24 pb-16">
                <div className="container mx-auto px-6 text-center py-20">
                    <Package className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                    <p className="text-muted-foreground text-lg mb-8">Your cart is empty</p>
                    <button
                        onClick={() => router.push("/shop")}
                        className="px-8 py-3 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-colors"
                    >
                        Continue Shopping
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-background pt-24 pb-16">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-12 pb-6 border-b border-border">
                    <h1 className="text-4xl font-heading font-bold text-foreground uppercase tracking-tighter mb-4">
                        Checkout
                    </h1>

                    {/* Step Indicator */}
                    <div className="flex items-center gap-2 text-xs">
                        <span className={step === "details" ? "text-foreground font-bold" : "text-muted-foreground"}>
                            1. Details
                        </span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground" />
                        <span className={step === "shipping" ? "text-foreground font-bold" : "text-muted-foreground"}>
                            2. Shipping
                        </span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground" />
                        <span className={step === "payment" ? "text-foreground font-bold" : "text-muted-foreground"}>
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
                                    <h2 className="text-xl font-heading font-bold text-foreground uppercase tracking-wider">
                                        Contact Information
                                    </h2>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                                placeholder="your@email.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                Phone *
                                            </label>
                                            <input
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Shipping */}
                            {step === "shipping" && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-heading font-bold text-foreground uppercase tracking-wider">
                                        Shipping Address
                                    </h2>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                First Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                Last Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.lastName}
                                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                            Address *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            placeholder="Street address"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                                State *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.state}
                                                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.pincode}
                                            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                            className="w-full px-4 py-3 bg-card border border-border text-foreground focus:border-foreground focus:outline-none"
                                            placeholder="400001"
                                        />
                                    </div>

                                    {/* Shipping Method */}
                                    <div className="pt-4">
                                        <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-3">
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
                                                        ? "border-foreground bg-card"
                                                        : "border-border hover:border-foreground/30"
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
                                                        <span className="text-sm text-foreground">{method.label}</span>
                                                    </div>
                                                    <span className="text-sm font-mono text-muted-foreground">{method.price}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Payment */}
                            {step === "payment" && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-heading font-bold text-foreground uppercase tracking-wider">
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
                                                    ? "border-foreground bg-card"
                                                    : "border-border hover:border-foreground/30"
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
                                                <span className="text-sm text-foreground">{method.label}</span>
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
                                        className="flex-1 py-4 border border-border text-foreground font-bold text-sm tracking-widest uppercase hover:bg-card transition-colors"
                                    >
                                        Back
                                    </button>
                                )}

                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-colors flex items-center justify-center gap-2"
                                >
                                    <Lock className="w-4 h-4" />
                                    {step === "payment" ? "Place Order" : "Continue"}
                                </button>
                            </div>

                            {step === "payment" && (
                                <p className="text-xs text-muted-foreground text-center">
                                    Secure payments. Limited stock reserved for 10 minutes.
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div>
                        <div className="sticky top-24 space-y-6 border border-border p-6 bg-card">
                            <h2 className="text-lg font-heading font-bold text-foreground uppercase tracking-wider border-b border-border pb-4">
                                Order Summary
                            </h2>

                            {/* Cart Items */}
                            <div className="space-y-4 max-h-64 overflow-y-auto">
                                {cart.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                        <div className="relative w-20 h-24 flex-shrink-0 bg-background">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-sm font-bold text-foreground">{item.name}</h3>
                                            <p className="text-xs text-muted-foreground">Size: {item.size}</p>
                                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                                            <p className="text-sm font-mono text-foreground mt-1">
                                                ₹{(item.price * item.quantity).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 border-t border-border pt-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span className="text-foreground font-mono">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Shipping</span>
                                    <span className="text-foreground font-mono">
                                        {shipping === 0 ? "Free" : `₹${shipping}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-bold border-t border-border pt-3">
                                    <span className="text-foreground">Total</span>
                                    <span className="text-foreground font-mono">₹{total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
