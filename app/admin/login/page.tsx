"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Shield, ArrowRight, Sparkles, AlertTriangle } from "lucide-react";

const ADMIN_CREDENTIALS = {
    email: "admin@korrupt.com",
    password: "Admin@123",
};

export default function AdminLoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        setTimeout(() => {
            if (
                formData.email === ADMIN_CREDENTIALS.email &&
                formData.password === ADMIN_CREDENTIALS.password
            ) {
                localStorage.setItem("adminAuth", "true");
                router.push("/admin");
            } else {
                setError("Invalid credentials. Access denied.");
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-[128px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />

            <div className="w-full max-w-md relative z-10">
                {/* Logo */}
                <div className="text-center mb-12">
                    <Link href="/" className="inline-block group">
                        <div className="text-5xl font-heading font-black tracking-tighter leading-none">
                            <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent group-hover:from-red-500 group-hover:via-white group-hover:to-red-500 transition-all duration-500">
                                KORRUPT
                            </span>
                        </div>
                        <div className="text-[9px] font-bold tracking-[0.3em] text-zinc-600 uppercase mt-1">
                            Built to Disrupt
                        </div>
                    </Link>
                </div>

                {/* Admin Login Card */}
                <div className="border-2 border-white/10 bg-zinc-950 p-8 md:p-12 relative">
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 via-white/10 to-red-500/20 blur-xl opacity-50" />

                    <div className="relative">
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 flex items-center justify-center border-2 border-red-500/50 bg-red-500/10">
                                <Shield className="w-7 h-7 text-red-500" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-heading font-black text-white uppercase tracking-tight">
                                    Admin Access
                                </h1>
                                <p className="text-xs text-red-500 uppercase tracking-[0.2em] font-bold">
                                    Restricted Area
                                </p>
                            </div>
                        </div>

                        <p className="text-sm text-zinc-500 mb-8 border-l-2 border-white/10 pl-4">
                            Enter your administrator credentials to access the dashboard.
                        </p>

                        {error && (
                            <div className="mb-8 p-4 border-2 border-red-500/30 bg-red-500/10 flex items-center gap-3">
                                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <p className="text-sm text-red-500 font-bold">{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email */}
                            <div>
                                <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3">
                                    Admin Email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full pl-12 pr-4 py-4 bg-black border-2 border-white/20 text-white font-mono placeholder:text-zinc-700 focus:border-white focus:outline-none transition-all"
                                        placeholder="admin@korrupt.com"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-xs font-bold tracking-wider text-white uppercase mb-3">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                    <input
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full pl-12 pr-4 py-4 bg-black border-2 border-white/20 text-white font-mono placeholder:text-zinc-700 focus:border-white focus:outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Authenticating..." : "Access Dashboard"}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>

                        <div className="mt-8 pt-8 border-t-2 border-white/10">
                            <p className="text-xs text-zinc-600 text-center flex items-center justify-center gap-2">
                                <Shield className="w-3 h-3" />
                                Unauthorized access is prohibited and monitored
                            </p>
                        </div>
                    </div>
                </div>

                {/* Back Link */}
                <div className="mt-8 text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-xs text-zinc-600 hover:text-white transition-colors uppercase tracking-wider">
                        <ArrowRight className="w-3 h-3 rotate-180" />
                        Back to Store
                    </Link>
                </div>
            </div>
        </main>
    );
}
