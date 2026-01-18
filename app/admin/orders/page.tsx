"use client";

import { useState } from "react";
import { Eye, Download } from "lucide-react";

// Mock orders
const ORDERS = [
    {
        id: "KR20250117",
        customer: "John Doe",
        email: "john@example.com",
        date: "2026-01-17",
        total: 17800,
        status: "delivered",
        items: 2,
    },
    {
        id: "KR20250116",
        customer: "Jane Smith",
        email: "jane@example.com",
        date: "2026-01-16",
        total: 12400,
        status: "in_transit",
        items: 1,
    },
    {
        id: "KR20250115",
        customer: "Mike Johnson",
        email: "mike@example.com",
        date: "2026-01-15",
        total: 8900,
        status: "processing",
        items: 1,
    },
    {
        id: "KR20250114",
        customer: "Sarah Wilson",
        email: "sarah@example.com",
        date: "2026-01-14",
        total: 4500,
        status: "delivered",
        items: 1,
    },
];

export default function OrdersPage() {
    const [orders] = useState(ORDERS);
    const [filter, setFilter] = useState<string>("all");

    const filteredOrders = filter === "all"
        ? orders
        : orders.filter((o) => o.status === filter);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "delivered":
                return "bg-green-500/20 text-green-500";
            case "in_transit":
                return "bg-yellow-500/20 text-yellow-500";
            case "processing":
                return "bg-blue-500/20 text-blue-500";
            default:
                return "bg-zinc-500/20 text-zinc-500";
        }
    };

    const getStatusLabel = (status: string) => {
        return status.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    };

    return (
        <div className="min-h-screen bg-black">
            <div className="p-6 md:p-8">
                {/* Header */}
                <div className="mb-12 pb-6 border-b border-white/5">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tighter mb-2">
                        Orders
                    </h1>
                    <p className="text-zinc-500">{filteredOrders.length} {filter !== "all" ? filter.replace("_", " ") : "total"} orders</p>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4 mb-8">
                    {[
                        { label: "All", value: "all" },
                        { label: "Processing", value: "processing" },
                        { label: "In Transit", value: "in_transit" },
                        { label: "Delivered", value: "delivered" },
                    ].map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => setFilter(tab.value)}
                            className={`px-4 py-2 text-sm font-bold tracking-wider uppercase transition-colors ${filter === tab.value
                                ? "bg-white text-black"
                                : "bg-zinc-950 text-zinc-500 hover:text-white border border-white/10"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Orders Table */}
                <div className="border border-white/10 bg-zinc-950 overflow-hidden">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 bg-black text-xs font-bold text-zinc-500 uppercase tracking-wider">
                        <div className="col-span-2">Order ID</div>
                        <div className="col-span-3">Customer</div>
                        <div className="col-span-2">Date</div>
                        <div className="col-span-2">Total</div>
                        <div className="col-span-1">Items</div>
                        <div className="col-span-1">Status</div>
                        <div className="col-span-1 text-right">Actions</div>
                    </div>

                    {/* Table Body */}
                    <div className="divide-y divide-white/5">
                        {filteredOrders.map((order) => (
                            <div
                                key={order.id}
                                className="grid grid-cols-12 gap-4 p-4 hover:bg-white/5 transition-colors items-center"
                            >
                                {/* Order ID */}
                                <div className="col-span-2">
                                    <span className="text-sm font-mono text-white">{order.id}</span>
                                </div>

                                {/* Customer */}
                                <div className="col-span-3">
                                    <p className="text-sm font-bold text-white">{order.customer}</p>
                                    <p className="text-xs text-zinc-600">{order.email}</p>
                                </div>

                                {/* Date */}
                                <div className="col-span-2">
                                    <span className="text-sm text-zinc-400">
                                        {new Date(order.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </span>
                                </div>

                                {/* Total */}
                                <div className="col-span-2">
                                    <span className="text-sm font-mono text-white">
                                        ₹{order.total.toLocaleString()}
                                    </span>
                                </div>

                                {/* Items */}
                                <div className="col-span-1">
                                    <span className="text-sm text-zinc-400">{order.items}</span>
                                </div>

                                {/* Status */}
                                <div className="col-span-1">
                                    <span className={`text-xs font-bold px-2 py-1 ${getStatusColor(order.status)}`}>
                                        {getStatusLabel(order.status)}
                                    </span>
                                </div>

                                {/* Actions */}
                                <div className="col-span-1 flex items-center justify-end gap-2">
                                    <button
                                        className="p-2 hover:bg-white/10 rounded transition-colors"
                                        title="View Details"
                                    >
                                        <Eye className="w-4 h-4 text-zinc-500" />
                                    </button>
                                    <button
                                        className="p-2 hover:bg-white/10 rounded transition-colors"
                                        title="Download Invoice"
                                    >
                                        <Download className="w-4 h-4 text-zinc-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Empty State */}
                {filteredOrders.length === 0 && (
                    <div className="border border-white/10 bg-zinc-950 p-20 text-center">
                        <p className="text-zinc-500">No orders found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
