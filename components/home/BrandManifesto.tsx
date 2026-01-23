"use client";

import { useEffect, useRef } from "react";

export function BrandManifesto() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-in");
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex items-center justify-center bg-card overflow-hidden transition-all duration-1000"
            style={{ willChange: "opacity, transform" }}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                    backgroundImage: "url(https://images.unsplash.com/photo-1529139574466-a302d2d3f524?q=80&w=2940&auto=format&fit=crop)",
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-5xl mx-auto space-y-12">
                    {/* Tagline */}
                    <p className="text-sm md:text-base font-bold tracking-[0.4em] text-brand uppercase animate-pulse">
                        The Manifesto
                    </p>

                    {/* Main Statement */}
                    <h2 className="text-6xl md:text-8xl lg:text-9xl font-heading font-black text-foreground uppercase tracking-tighter leading-[0.85]">
                        BUILT TO
                        <br />
                        <span className="text-brand">
                            DISRUPT
                        </span>
                    </h2>

                    {/* Description */}
                    <div className="max-w-3xl mx-auto space-y-6">
                        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                            We don't follow trends. We create movements.
                        </p>
                        <p className="text-lg md:text-xl text-muted-foreground/70 leading-relaxed">
                            Every stitch, every fabric choice, every design decision is engineered
                            to challenge conformity. This isn't streetwear—it's a statement.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
                        <div className="border-l-2 border-brand pl-6">
                            <p className="text-4xl md:text-5xl font-mono font-black text-foreground mb-2">
                                500+
                            </p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                                GSM Cotton
                            </p>
                        </div>
                        <div className="border-l-2 border-border pl-6">
                            <p className="text-4xl md:text-5xl font-mono font-black text-foreground mb-2">
                                100%
                            </p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                                Premium Quality
                            </p>
                        </div>
                        <div className="border-l-2 border-border pl-6">
                            <p className="text-4xl md:text-5xl font-mono font-black text-foreground mb-2">
                                0
                            </p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                                Compromises
                            </p>
                        </div>
                    </div>

                    {/* Signature */}
                    <div className="pt-12">
                        <p className="text-sm text-muted-foreground/50 uppercase tracking-[0.3em]">
                            KORRUPT — EST. 2026
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
