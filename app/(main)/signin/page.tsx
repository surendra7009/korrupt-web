"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function SignInPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock sign in
        console.log("Sign in:", formData);
        router.push("/account");
    };

    return (
        <main className="min-h-screen bg-black flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-12">
                    <Link href="/" className="inline-block">
                        <div className="text-4xl font-heading font-black tracking-tighter leading-none">
                            <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent">
                                KORRUPT
                            </span>
                        </div>
                        <div className="text-[9px] font-bold tracking-[0.3em] text-zinc-600 uppercase mt-1">
                            Built to Disrupt
                        </div>
                    </Link>
                </div>

                {/* Sign In Card */}
                <div className="border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 md:p-10">
                    <h1 className="text-2xl font-heading font-bold text-white uppercase tracking-wider mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-zinc-500 mb-8">
                        Sign in to your account to continue
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-black border border-white/10 text-white placeholder:text-zinc-700 focus:border-white/30 focus:outline-none transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                                    Password
                                </label>
                                <Link href="#" className="text-xs text-zinc-600 hover:text-white transition-colors">
                                    Forgot?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-black border border-white/10 text-white placeholder:text-zinc-700 focus:border-white/30 focus:outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/5"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="px-4 bg-gradient-to-br from-zinc-950 to-black text-zinc-600 uppercase tracking-wider">
                                Or
                            </span>
                        </div>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-zinc-500">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-white font-bold hover:text-zinc-300 transition-colors">
                            Sign Up
                        </Link>
                    </p>
                </div>

                {/* Admin Link */}
                <div className="mt-8 text-center">
                    <Link href="/admin" className="text-xs text-zinc-700 hover:text-zinc-500 transition-colors uppercase tracking-wider">
                        Admin Access
                    </Link>
                </div>
            </div>
        </main>
    );
}
