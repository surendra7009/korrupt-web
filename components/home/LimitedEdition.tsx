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
        <section className="relative py-32 bg-card overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Limited Edition Info */}
                        <div className="space-y-8">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-background">
                                <Flame className="w-4 h-4 animate-pulse" />
                                <span className="text-xs font-bold uppercase tracking-wider">
                                    Limited Drop - Ending Soon
                                </span>
                            </div>

                            {/* Title */}
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tighter leading-none">
                                <span className="text-foreground">Exclusive</span>
                                <br />
                                <span className="text-brand">
                                    Access Only
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                Only <span className="text-foreground font-bold">100 pieces</span> crafted. Once they're gone, they're gone forever.
                                <span className="block mt-2 text-brand font-bold">No restocks. No second chances.</span>
                            </p>

                            {/* Stats */}
                            <div className="flex items-center gap-8 pt-4">
                                <div className="border border-brand/50 p-4">
                                    <p className="text-5xl font-mono font-black text-brand mb-1">
                                        37
                                    </p>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                        Pieces Left
                                    </p>
                                </div>
                                <div className="w-px h-16 bg-border" />
                                <div className="border border-border p-4">
                                    <p className="text-5xl font-mono font-black text-foreground mb-1">
                                        100
                                    </p>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                        Total Made
                                    </p>
                                </div>
                            </div>

                            {/* Urgency Messages */}
                            <div className="space-y-3 pt-4">
                                <div className="flex items-center gap-3">
                                    <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
                                    <p className="text-sm text-muted-foreground">37 people viewing right now</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Zap className="w-4 h-4 text-brand animate-pulse" />
                                    <p className="text-sm text-muted-foreground">12 sold in the last 24 hours</p>
                                </div>
                            </div>

                            {/* CTA */}
                            <Link
                                href="/drop-01"
                                className="group inline-flex items-center gap-4 px-10 py-5 bg-brand text-background font-bold text-sm tracking-widest uppercase hover:bg-foreground transition-all duration-500 mt-8 relative overflow-hidden"
                            >
                                <span className="relative z-10">Claim Yours Now</span>
                                <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>

                        {/* Right: Countdown Timer */}
                        <div className="relative">
                            {/* Timer Card */}
                            <div className="relative border border-border bg-background p-6 md:p-12 shadow-xl">
                                <div className="relative">
                                    {/* Timer Icon */}
                                    <div className="flex items-center justify-center md:justify-start gap-3 mb-6 md:mb-8">
                                        <Clock className="w-5 h-5 md:w-6 md:h-6 text-brand" />
                                        <p className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wider">
                                            Drop Ends In
                                        </p>
                                    </div>

                                    {/* Countdown Display */}
                                    <div className="grid grid-cols-3 gap-3 md:gap-6">
                                        <div className="text-center">
                                            <div className="relative bg-card border border-border p-3 md:p-6 mb-2 md:mb-3 group hover:border-foreground/30 transition-all">
                                                <p className="text-3xl md:text-5xl font-mono font-black text-foreground relative z-10">
                                                    {String(timeLeft.hours).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">
                                                Hours
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <div className="relative bg-card border border-border p-3 md:p-6 mb-2 md:mb-3 group hover:border-foreground/30 transition-all">
                                                <p className="text-3xl md:text-5xl font-mono font-black text-foreground relative z-10">
                                                    {String(timeLeft.minutes).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">
                                                Minutes
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <div className="relative bg-card border border-brand/50 p-3 md:p-6 mb-2 md:mb-3">
                                                <p className="text-3xl md:text-5xl font-mono font-black text-brand relative z-10">
                                                    {String(timeLeft.seconds).padStart(2, "0")}
                                                </p>
                                            </div>
                                            <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">
                                                Seconds
                                            </p>
                                        </div>
                                    </div>

                                    {/* Urgency Message */}
                                    <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-border">
                                        <p className="text-xs md:text-sm text-muted-foreground text-center">
                                            After this, the drop is <span className="text-brand font-bold">permanently closed</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Trust Signal */}
                    <div className="mt-16 pt-12 border-t border-border text-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
                            Certified Authenticity • Lifetime Warranty • Free Worldwide Shipping
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
