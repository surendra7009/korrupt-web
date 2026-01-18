"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight, Loader2 } from "lucide-react";

function OrderSuccessContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("orderId");

    return (
        <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
            {/* Success Icon */}
            <div className="flex justify-center">
                <div className="p-6 rounded-full border-2 border-green-500 bg-green-500/10">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                </div>
            </div>

            {/* Title */}
            <div>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mb-4">
                    Order Confirmed
                </h1>
                <p className="text-zinc-400 text-lg">
                    Thank you for your purchase. Your order has been received.
                </p>
            </div>

            {/* Order ID */}
            {orderId && (
                <div className="border border-white/10 bg-zinc-950 p-6">
                    <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase mb-2">
                        Order ID
                    </p>
                    <p className="text-2xl font-mono text-white">{orderId}</p>
                </div>
            )}

            {/* Estimated Delivery */}
            <div className="flex items-center justify-center gap-3 text-zinc-400">
                <Package className="w-5 h-5" />
                <span className="text-sm">
                    Estimated delivery: <strong className="text-white">5-7 business days</strong>
                </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Link
                    href="/shop"
                    className="flex-1 py-4 bg-white text-black text-center font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                >
                    Continue Shopping
                </Link>

                <Link
                    href="/account"
                    className="flex-1 py-4 border border-white/10 text-white text-center font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                >
                    View Orders
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            {/* Additional Info */}
            <div className="pt-8 border-t border-white/5">
                <p className="text-sm text-zinc-600 mb-4">
                    A confirmation email has been sent to your registered email address.
                </p>
                <p className="text-xs text-zinc-700">
                    Need help? Contact us at <span className="text-white underline">support@korrupt.com</span>
                </p>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="max-w-2xl mx-auto text-center py-24">
            <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading order details...</p>
        </div>
    );
}

export default function OrderSuccessPage() {
    return (
        <main className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-6">
                <Suspense fallback={<LoadingState />}>
                    <OrderSuccessContent />
                </Suspense>
            </div>
        </main>
    );
}
