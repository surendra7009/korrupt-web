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
        console.log("Sign in:", formData);
        router.push("/account");
    };

    return (
        <main className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-12">
                    <Link href="/" className="inline-block">
                        <div className="text-4xl font-heading font-black tracking-tighter leading-none">
                            <span className="text-foreground">
                                KORRUPT
                            </span>
                        </div>
                        <div className="text-[9px] font-bold tracking-[0.3em] text-muted-foreground uppercase mt-1">
                            Built to Disrupt
                        </div>
                    </Link>
                </div>

                {/* Sign In Card */}
                <div className="border border-border bg-card p-8 md:p-10">
                    <h1 className="text-2xl font-heading font-bold text-foreground uppercase tracking-wider mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-muted-foreground mb-8">
                        Sign in to your account to continue
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase mb-3">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase">
                                    Password
                                </label>
                                <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                                    Forgot?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full py-4 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-colors flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="px-4 bg-card text-muted-foreground uppercase tracking-wider">
                                Or
                            </span>
                        </div>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-muted-foreground">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-foreground font-bold hover:text-brand transition-colors">
                            Sign Up
                        </Link>
                    </p>
                </div>

                {/* Admin Link */}
                <div className="mt-8 text-center">
                    <Link href="/admin" className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
                        Admin Access
                    </Link>
                </div>
            </div>
        </main>
    );
}
