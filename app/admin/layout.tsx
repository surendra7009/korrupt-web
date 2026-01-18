"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    Users,
    Settings,
    TrendingUp,
    Bell,
    LogOut,
    ChevronRight,
    Sparkles
} from "lucide-react";

const SIDEBAR_ITEMS = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
    { name: "Customers", href: "/admin/customers", icon: Users, disabled: true },
    { name: "Analytics", href: "/admin/analytics", icon: TrendingUp, disabled: true },
    { name: "Settings", href: "/admin/settings", icon: Settings, disabled: true },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Don't show sidebar on login page
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-black flex">
            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 bg-zinc-950 border-r-2 border-white/10 fixed inset-y-0 left-0 z-40">
                {/* Logo */}
                <div className="h-20 flex items-center px-6 border-b-2 border-white/10">
                    <Link href="/" className="group flex items-center gap-3">
                        <div className="text-2xl font-heading font-black tracking-tighter">
                            <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent group-hover:from-red-500 group-hover:via-white group-hover:to-red-500 transition-all duration-500">
                                KORRUPT
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Admin Badge */}
                <div className="px-6 py-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center bg-red-500/10 border border-red-500/30">
                            <Sparkles className="w-5 h-5 text-red-500" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">Admin Panel</p>
                            <p className="text-[10px] text-zinc-600 uppercase tracking-wider">Super Admin</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {SIDEBAR_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.disabled ? "#" : item.href}
                                className={`group flex items-center gap-4 px-4 py-3 transition-all ${item.disabled
                                        ? "opacity-40 cursor-not-allowed"
                                        : isActive
                                            ? "bg-white text-black"
                                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${isActive ? "text-black" : ""}`} />
                                <span className="text-sm font-bold uppercase tracking-wider flex-1">{item.name}</span>
                                {item.disabled && (
                                    <span className="text-[9px] bg-zinc-800 text-zinc-500 px-2 py-0.5 uppercase">Soon</span>
                                )}
                                {!item.disabled && (
                                    <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? "opacity-100" : ""}`} />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t-2 border-white/10">
                    <div className="px-4 py-3 bg-zinc-900 border border-white/5 mb-4">
                        <p className="text-[10px] text-zinc-600 uppercase tracking-wider mb-1">Logged in as</p>
                        <p className="text-sm text-white font-bold truncate">admin@korrupt.com</p>
                    </div>
                    <button
                        onClick={() => {
                            localStorage.removeItem("adminAuth");
                            window.location.href = "/admin/login";
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-xl border-b-2 border-white/10">
                <div className="flex items-center justify-between px-4 h-16">
                    <Link href="/admin" className="text-xl font-heading font-black">
                        <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent">
                            KORRUPT
                        </span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold tracking-widest text-red-500 uppercase">Admin</span>
                        <button
                            onClick={() => {
                                localStorage.removeItem("adminAuth");
                                window.location.href = "/admin/login";
                            }}
                            className="w-8 h-8 flex items-center justify-center border border-red-500/30 text-red-500"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 lg:ml-72">
                {/* Top Bar */}
                <header className="hidden lg:flex sticky top-0 z-30 bg-black/90 backdrop-blur-xl border-b-2 border-white/10 h-16 items-center justify-between px-8">
                    <div className="flex items-center gap-4">
                        <p className="text-sm text-zinc-500">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative w-10 h-10 flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors">
                            <Bell className="w-4 h-4 text-white" />
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">3</span>
                        </button>
                        <Link href="/" className="px-4 py-2 border border-white/10 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors">
                            View Store
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <div className="lg:pt-0 pt-16">
                    {children}
                </div>
            </main>
        </div>
    );
}
