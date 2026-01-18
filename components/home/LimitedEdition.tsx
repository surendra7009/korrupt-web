"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, Flame, ArrowRight, Zap } from "lucide-react";

export function LimitedEdition() {
    const [timeLeft, setTimeLeft] = useState({
        hours: 23,
        minutes: 45,
        seconds: 30,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative py-32 bg-black overflow-hidden">
            {/* Animated Background with Multiple Glows */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-red-500/50 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Limited Edition Info */}
                        <div className="space-y-8">
                            {/* Badge with glow */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 relative">
                                <div className="absolute inset-0 bg-red-600 blur-xl animate-pulse" />
                                <Flame className="w-4 h-4 text-white relative z-10 animate-pulse" />
                                <span className="text-xs font-bold text-white uppercase tracking-wider relative z-10">
                                    Limited Drop - Ending Soon
                                </span>
                            </div>

                            {/* Title with gradient */}
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tighter leading-none">
                                <span className="text-white">Exclusive</span>
                                <br />
                                <span className="bg-gradient-to-r from-red-500 via-white to-red-500 bg-clip-text text-transparent animate-pulse">
                                    Access Only
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="text-xl text-zinc-400 leading-relaxed">
                                Only <span className="text-white font-bold">100 pieces</span> crafted. Once they're gone, they're gone forever.
                                <span className="block mt-2 text-red-400 font-bold">No restocks. No second chances.</span>
                            </p>

                            {/* Stats with urgency */}
                            <div className="flex items-center gap-8 pt-4">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-red-500/20 blur-xl animate-pulse" />
                                    <div className="relative border border-red-500/50 p-4">
                                        <p className="text-5xl font-mono font-black text-red-500 mb-1 animate-pulse">
                                            37
                                        </p>
                                        <p className="text-xs text-zinc-600 uppercase tracking-wider">
                                            Pieces Left
                                        </p>
                                    </div>
                                </div>
                                <div className="w-px h-16 bg-white/10" />
                                <div className="border border-white/10 p-4">
                                    <p className="text-5xl font-mono font-black text-white mb-1">
                                        100
                                    </p>
                                    <p className="text-xs text-zinc-600 uppercase tracking-wider">
                                        Total Made
                                    </p>
                                </div>
                            </div>

                            {/* Urgency Messages */}
                            <div className="space-y-3 pt-4">
                                <div className="flex items-center gap-3">
                                    <Zap className="w-4 h-4 text-yellow-400 animate-pulse" />
                                    <p className="text-sm text-zinc-400">37 people viewing right now</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Zap className="w-4 h-4 text-red-400 animate-pulse" />
                                    <p className="text-sm text-zinc-400">12 sold in the last 24 hours</p>
                                </div>
                            </div>

                            {/* CTA with premium hover */}
                            <Link
                                href="/drop-01"
                                className="group inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-sm tracking-widest uppercase hover:from-white hover:to-white hover:text-black transition-all duration-500 mt-8 relative overflow-hidden"
                            >
                                <span className="relative z-10">Claim Yours Now</span>
                                <div className="absolute inset-0 bg-black transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                                <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>

                        {/* Right: Countdown Timer */}
                        <div className="relative">
                            {/* Timer Card with glow */}
                            <div className="relative border-2 border-white/10 bg-gradient-to-br from-zinc-950 to-black p-6 md:p-12">
                                {/* Animated border glow */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-red-500/50 via-white/50 to-red-500/50 blur-xl animate-pulse" />

                                <div className="relative">
                                    {/* Timer Icon */}
                                    <div className="flex items-center justify-center md:justify-start gap-3 mb-6 md:mb-8">
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-red-500 blur-md animate-pulse" />
                                            <Clock className="w-5 h-5 md:w-6 md:h-6 text-red-500 relative z-10" />
                                        </div>
                                        <p className="text-xs md:text-sm font-bold text-zinc-500 uppercase tracking-wider">
                                            Drop Ends In
                                        </p>
                                    </div>

                                    {/* Countdown Display */}
                                    <div className="grid grid-cols-3 gap-3 md:gap-6">
                                        <div className="text-center">
                                            <div className="relative bg-black border-2 border-white/10 p-3 md:p-6 mb-2 md:mb-3 group hover:border-white/30 transition-all">
                                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <p className="text-3xl md:text-5xl font-mono font-black text-white relative z-10">
                                                    {String(timeLeft.hours).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-wider">
                                                Hours
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <div className="relative bg-black border-2 border-white/10 p-3 md:p-6 mb-2 md:mb-3 group hover:border-white/30 transition-all">
                                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <p className="text-3xl md:text-5xl font-mono font-black text-white relative z-10">
                                                    {String(timeLeft.minutes).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-wider">
                                                Minutes
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <div className="relative bg-black border-2 border-red-500/50 p-3 md:p-6 mb-2 md:mb-3 animate-pulse">
                                                <div className="absolute inset-0 bg-red-500/10" />
                                                <p className="text-3xl md:text-5xl font-mono font-black text-red-500 relative z-10">
                                                    {String(timeLeft.seconds).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-wider">
                                                Seconds
                                            </p>
                                        </div>
                                    </div>

                                    {/* Urgency Message */}
                                    <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/5">
                                        <p className="text-xs md:text-sm text-zinc-500 text-center">
                                            After this, the drop is <span className="text-red-400 font-bold animate-pulse">permanently closed</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Trust Signal */}
                    <div className="mt-16 pt-12 border-t border-white/5 text-center">
                        <p className="text-xs text-zinc-600 uppercase tracking-wider mb-4">
                            Certified Authenticity • Lifetime Warranty • Free Worldwide Shipping
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
