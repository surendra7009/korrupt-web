"use client";

import Link from "next/link";
import { Package, ShoppingBag, Users, TrendingUp, Eye, ArrowUpRight, ArrowDownRight, Sparkles, Plus, BarChart3 } from "lucide-react";
import { AdminAuthGuard } from "@/components/auth/AdminAuthGuard";

// Mock data
const STATS = [
    {
        label: "Total Revenue",
        value: "₹2,45,800",
        change: "+12.5%",
        trend: "up",
        icon: TrendingUp,
        previous: "₹2,18,000",
    },
    {
        label: "Total Orders",
        value: "156",
        change: "+8.2%",
        trend: "up",
        icon: ShoppingBag,
        previous: "144",
    },
    {
        label: "Active Products",
        value: "24",
        change: "+2",
        trend: "up",
        icon: Package,
        previous: "22",
    },
    {
        label: "Total Customers",
        value: "1,234",
        change: "+18%",
        trend: "up",
        icon: Users,
        previous: "1,046",
    },
];

const RECENT_ORDERS = [
    { id: "KR20250117", customer: "John Doe", total: 17800, status: "Delivered", items: 3 },
    { id: "KR20250116", customer: "Jane Smith", total: 12400, status: "In Transit", items: 2 },
    { id: "KR20250115", customer: "Mike Johnson", total: 8900, status: "Processing", items: 1 },
    { id: "KR20250114", customer: "Sarah Wilson", total: 4500, status: "Delivered", items: 1 },
];

const TOP_PRODUCTS = [
    { name: "Heavyweight Hoodie - Noir", sales: 45, revenue: "₹4,00,500", stock: 12 },
    { name: "Tactical Cargo Noir", sales: 32, revenue: "₹3,96,800", stock: 8 },
    { name: "Oversized Heavy Tee", sales: 28, revenue: "₹1,26,000", stock: 24 },
];

export default function AdminDashboard() {
    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-black relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                    }} />
                </div>
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

                <div className="p-6 md:p-8 relative z-10">
                    {/* Header */}
                    <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                                <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                                    Overview
                                </p>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-2">
                                Dashboard
                            </h1>
                            <p className="text-zinc-500">Welcome back! Here's what's happening with your store.</p>
                        </div>
                        <Link
                            href="/admin/products/add"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                        >
                            <Plus className="w-4 h-4" />
                            Add Product
                        </Link>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
                        {STATS.map((stat, idx) => (
                            <div
                                key={idx}
                                className="group relative border-2 border-white/10 bg-zinc-950 p-6 hover:border-white/30 transition-all duration-300"
                            >
                                {/* Glow */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative">
                                    {/* Icon & Change */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="w-14 h-14 flex items-center justify-center border-2 border-white/20 group-hover:border-red-500 transition-colors">
                                            <stat.icon className="w-6 h-6 text-white group-hover:text-red-500 transition-colors" />
                                        </div>
                                        <div className={`flex items-center gap-1 px-2 py-1 ${stat.trend === "up" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                                            {stat.trend === "up" ? (
                                                <ArrowUpRight className="w-3 h-3 text-green-500" />
                                            ) : (
                                                <ArrowDownRight className="w-3 h-3 text-red-500" />
                                            )}
                                            <span className={`text-xs font-bold ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                                                {stat.change}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Value */}
                                    <div className="space-y-2">
                                        <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">
                                            {stat.label}
                                        </p>
                                        <p className="text-3xl md:text-4xl font-mono font-black text-white">
                                            {stat.value}
                                        </p>
                                        <p className="text-xs text-zinc-600 font-mono">
                                            from {stat.previous}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid xl:grid-cols-2 gap-8 mb-12">
                        {/* Recent Orders */}
                        <div className="border-2 border-white/10 bg-zinc-950 p-6 md:p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 flex items-center justify-center border-2 border-white/20">
                                        <ShoppingBag className="w-5 h-5 text-white" />
                                    </div>
                                    <h2 className="text-lg md:text-xl font-heading font-black text-white uppercase tracking-tight">
                                        Recent Orders
                                    </h2>
                                </div>
                                <Link
                                    href="/admin/orders"
                                    className="flex items-center gap-2 text-xs text-zinc-500 hover:text-red-500 transition-colors font-bold uppercase tracking-wider"
                                >
                                    View All
                                    <Eye className="w-3 h-3" />
                                </Link>
                            </div>

                            <div className="space-y-4">
                                {RECENT_ORDERS.map((order) => (
                                    <div
                                        key={order.id}
                                        className="group p-4 md:p-5 border-2 border-white/10 bg-black hover:border-white/30 transition-all"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-sm font-mono text-white font-bold">
                                                #{order.id}
                                            </span>
                                            <span
                                                className={`text-[10px] font-bold px-3 py-1 uppercase tracking-wider ${order.status === "Delivered"
                                                        ? "bg-green-500/20 text-green-500 border border-green-500/30"
                                                        : order.status === "In Transit"
                                                            ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30"
                                                            : "bg-blue-500/20 text-blue-500 border border-blue-500/30"
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-white font-bold">{order.customer}</p>
                                                <p className="text-xs text-zinc-600">{order.items} item(s)</p>
                                            </div>
                                            <span className="text-lg font-mono text-white font-black">
                                                ₹{order.total.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Top Products */}
                        <div className="border-2 border-white/10 bg-zinc-950 p-6 md:p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 flex items-center justify-center border-2 border-white/20">
                                        <BarChart3 className="w-5 h-5 text-white" />
                                    </div>
                                    <h2 className="text-lg md:text-xl font-heading font-black text-white uppercase tracking-tight">
                                        Top Products
                                    </h2>
                                </div>
                                <Link
                                    href="/admin/products"
                                    className="flex items-center gap-2 text-xs text-zinc-500 hover:text-red-500 transition-colors font-bold uppercase tracking-wider"
                                >
                                    Manage
                                    <Eye className="w-3 h-3" />
                                </Link>
                            </div>

                            <div className="space-y-4">
                                {TOP_PRODUCTS.map((product, idx) => (
                                    <div
                                        key={idx}
                                        className="group p-4 md:p-5 border-2 border-white/10 bg-black hover:border-white/30 transition-all"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs font-mono text-red-500">#{idx + 1}</span>
                                                <h3 className="text-sm font-bold text-white">
                                                    {product.name}
                                                </h3>
                                            </div>
                                            <span className="text-xs text-zinc-500 font-mono">
                                                {product.stock} in stock
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs text-zinc-500">{product.sales} sold</p>
                                            <p className="text-lg font-mono font-black text-green-500">
                                                {product.revenue}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="border-t-2 border-white/10 pt-12">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            <h2 className="text-xl md:text-2xl font-heading font-black text-white uppercase tracking-tight">
                                Quick Actions
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                            <Link
                                href="/admin/products"
                                className="group relative p-6 md:p-8 border-2 border-white/10 bg-zinc-950 hover:border-white/30 transition-all"
                            >
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative">
                                    <div className="w-14 h-14 flex items-center justify-center border-2 border-white/20 mb-6 group-hover:border-red-500 transition-colors">
                                        <Package className="w-6 h-6 text-white group-hover:text-red-500 transition-colors" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wider group-hover:text-red-500 transition-colors">
                                        Manage Products
                                    </h3>
                                    <p className="text-sm text-zinc-500">
                                        Add, edit, or remove products from your store
                                    </p>
                                </div>
                            </Link>

                            <Link
                                href="/admin/orders"
                                className="group relative p-6 md:p-8 border-2 border-white/10 bg-zinc-950 hover:border-white/30 transition-all"
                            >
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative">
                                    <div className="w-14 h-14 flex items-center justify-center border-2 border-white/20 mb-6 group-hover:border-red-500 transition-colors">
                                        <ShoppingBag className="w-6 h-6 text-white group-hover:text-red-500 transition-colors" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wider group-hover:text-red-500 transition-colors">
                                        View Orders
                                    </h3>
                                    <p className="text-sm text-zinc-500">
                                        Track and manage customer orders
                                    </p>
                                </div>
                            </Link>

                            <div className="relative p-6 md:p-8 border-2 border-white/10 bg-zinc-950 opacity-60">
                                <div className="absolute top-4 right-4 px-2 py-1 bg-zinc-800 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                                    Coming Soon
                                </div>
                                <div className="w-14 h-14 flex items-center justify-center border-2 border-white/10 mb-6">
                                    <TrendingUp className="w-6 h-6 text-zinc-600" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-600 mb-2 uppercase tracking-wider">
                                    Analytics
                                </h3>
                                <p className="text-sm text-zinc-700">
                                    Deep insights into your store performance
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
}
