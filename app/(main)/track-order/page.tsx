"use client";

import { useState } from "react";
import { Search, Package, Truck, CheckCircle, MapPin } from "lucide-react";

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState("");
    const [tracking, setTracking] = useState<any>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Mock tracking data
        setTracking({
            orderId: orderId,
            status: "In Transit",
            estimatedDelivery: "January 22, 2026",
            timeline: [
                {
                    status: "Order Confirmed",
                    date: "January 15, 2026 10:30 AM",
                    completed: true,
                },
                {
                    status: "Picked Up",
                    date: "January 16, 2026 2:15 PM",
                    completed: true,
                },
                {
                    status: "In Transit",
                    date: "January 17, 2026 8:00 AM",
                    completed: true,
                },
                {
                    status: "Out for Delivery",
                    date: "Pending",
                    completed: false,
                },
                {
                    status: "Delivered",
                    date: "Pending",
                    completed: false,
                },
            ],
            currentLocation: "Mumbai Distribution Center",
        });
    };

    return (
        <main className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Header */}
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                            Track Your Order
                        </h1>
                        <p className="text-zinc-500">
                            Enter your order ID to check delivery status
                        </p>
                    </div>

                    {/* Search Form */}
                    <form onSubmit={handleSubmit} className="mb-12">
                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder="Enter Order ID (e.g., KR20250117)"
                                required
                                className="flex-1 px-6 py-4 bg-zinc-950 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                            />
                            <button
                                type="submit"
                                className="px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors flex items-center gap-2"
                            >
                                <Search className="w-4 h-4" />
                                Track
                            </button>
                        </div>
                    </form>

                    {/* Tracking Results */}
                    {tracking && (
                        <div className="space-y-8">
                            {/* Status Card */}
                            <div className="border border-white/10 bg-zinc-950 p-8">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Order ID</p>
                                        <p className="text-2xl font-mono text-white">{tracking.orderId}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Status</p>
                                        <p className="text-lg font-bold text-yellow-500">{tracking.status}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 bg-black/50 border border-white/5">
                                    <MapPin className="w-5 h-5 text-zinc-500" />
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase tracking-wider">Current Location</p>
                                        <p className="text-sm text-white">{tracking.currentLocation}</p>
                                    </div>
                                </div>

                                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20">
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Estimated Delivery</p>
                                    <p className="text-lg font-bold text-green-500">{tracking.estimatedDelivery}</p>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="border border-white/10 bg-zinc-950 p-8">
                                <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-8">
                                    Tracking Timeline
                                </h2>

                                <div className="space-y-6">
                                    {tracking.timeline.map((event: any, idx: number) => (
                                        <div key={idx} className="flex gap-4">
                                            {/* Icon */}
                                            <div className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center ${event.completed
                                                    ? "border-green-500 bg-green-500/20"
                                                    : "border-white/20 bg-zinc-900"
                                                }`}>
                                                {event.completed ? (
                                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                                ) : idx === 3 ? (
                                                    <Truck className="w-5 h-5 text-zinc-600" />
                                                ) : (
                                                    <Package className="w-5 h-5 text-zinc-600" />
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 pb-6 border-b border-white/5 last:border-0">
                                                <h3 className={`text-sm font-bold uppercase tracking-wider mb-1 ${event.completed ? "text-white" : "text-zinc-600"
                                                    }`}>
                                                    {event.status}
                                                </h3>
                                                <p className="text-xs text-zinc-500">{event.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Help */}
                            <div className="text-center border-t border-white/5 pt-8">
                                <p className="text-sm text-zinc-500 mb-4">
                                    Need help with your order?
                                </p>
                                <a
                                    href="/contact"
                                    className="text-sm text-white underline hover:text-zinc-300 transition-colors"
                                >
                                    Contact Support
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
