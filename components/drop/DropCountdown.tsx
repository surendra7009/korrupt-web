"use client";

import { useEffect, useState } from "react";
import { Clock, ArrowRight, Bell } from "lucide-react";

export function DropCountdown() {
    const [timeLeft, setTimeLeft] = useState({
        days: 19,
        hours: 12,
        minutes: 34,
        seconds: 56,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                } else if (prev.days > 0) {
                    return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative py-32 bg-card overflow-hidden border-t border-border">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center">
                    {/* Header */}
                    <div className="inline-flex items-center gap-3 px-6 py-2 border border-border bg-background backdrop-blur mb-12 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-xs font-bold tracking-[0.2em] text-foreground uppercase">
                            Global Release Timer
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-heading font-black text-foreground uppercase tracking-tighter mb-16 text-center">
                        Next Drop <span className="text-brand">Imminent</span>
                    </h2>

                    {/* Timer Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 mb-20 w-full max-w-5xl">
                        {[
                            { label: "Days", value: timeLeft.days },
                            { label: "Hours", value: timeLeft.hours },
                            { label: "Minutes", value: timeLeft.minutes },
                            { label: "Seconds", value: timeLeft.seconds },
                        ].map((item, i) => (
                            <div key={item.label} className="relative group">
                                {/* Timer Card */}
                                <div className="relative aspect-square flex flex-col items-center justify-center bg-background border border-border group-hover:border-brand/50 transition-colors duration-500">
                                    {/* Corner accents */}
                                    <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                    <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />

                                    {/* Number */}
                                    <span className="text-6xl md:text-8xl lg:text-9xl font-heading font-black text-foreground tabular-nums tracking-tighter group-hover:text-brand transition-colors duration-300">
                                        {String(item.value).padStart(2, "0")}
                                    </span>
                                </div>

                                {/* Label */}
                                <div className="absolute -bottom-8 left-0 w-full text-center">
                                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground group-hover:text-foreground transition-colors">
                                        {item.label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex items-center gap-4 px-8 py-4 bg-background border border-border">
                            <Bell className="w-5 h-5 text-foreground" />
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-foreground uppercase tracking-wider">Get Notified</span>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Don't miss the drop</span>
                            </div>
                        </div>

                        <button className="group relative px-10 py-4 bg-foreground overflow-hidden">
                            <div className="absolute inset-0 bg-brand transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 origin-left" />
                            <div className="relative flex items-center gap-3">
                                <span className="text-background group-hover:text-background font-bold text-sm tracking-[0.2em] uppercase transition-colors">
                                    Join The Waitlist
                                </span>
                                <ArrowRight className="w-4 h-4 text-background group-hover:text-background transition-colors transform group-hover:translate-x-1" />
                            </div>
                        </button>
                    </div>

                    <p className="mt-12 text-muted-foreground text-xs uppercase tracking-widest animate-pulse">
                        * Limited quantities available globally
                    </p>
                </div>
            </div>
        </section>
    );
}
