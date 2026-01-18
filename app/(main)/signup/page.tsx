"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

export default function SignUpPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords don't match!");
            return;
        }
        // Mock sign up
        console.log("Sign up:", formData);
        router.push("/signin");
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

                {/* Sign Up Card */}
                <div className="border border-white/10 bg-gradient-to-br from-zinc-950 to-black p-8 md:p-10">
                    <h1 className="text-2xl font-heading font-bold text-white uppercase tracking-wider mb-2">
                        Create Account
                    </h1>
                    <p className="text-sm text-zinc-500 mb-8">
                        Join the KORRUPT movement
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-black border border-white/10 text-white placeholder:text-zinc-700 focus:border-white/30 focus:outline-none transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                        </div>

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
                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                Password
                            </label>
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

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                                <input
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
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
                            Create Account
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    {/* Terms */}
                    <p className="text-xs text-zinc-600 text-center mt-6">
                        By signing up, you agree to our{" "}
                        <Link href="#" className="text-zinc-500 hover:text-white transition-colors">
                            Terms
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="text-zinc-500 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                    </p>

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

                    {/* Sign In Link */}
                    <p className="text-center text-sm text-zinc-500">
                        Already have an account?{" "}
                        <Link href="/signin" className="text-white font-bold hover:text-zinc-300 transition-colors">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
