import Link from "next/link";
import { Sparkles, ArrowRight, Flame } from "lucide-react";

export function DropHero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
            <div className="relative z-10 container mx-auto px-6 text-center py-20">
                {/* Drop Badge */}
                <div className="inline-flex items-center gap-3 px-6 py-3 border border-brand/50 bg-brand/10 mb-12">
                    <Flame className="w-4 h-4 text-brand animate-pulse" />
                    <span className="text-xs font-bold tracking-[0.3em] text-brand uppercase">
                        Drop 01 — Live Now
                    </span>
                    <div className="w-2 h-2 bg-brand rounded-full animate-pulse" />
                </div>

                {/* Title */}
                <h1 className="text-6xl md:text-9xl lg:text-[12rem] font-heading font-black uppercase tracking-tighter leading-[0.85] mb-8">
                    <span className="block text-foreground">Corruption</span>
                    <span className="block text-brand">
                        Series
                    </span>
                </h1>

                {/* Animated divider */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
                    <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
                </div>

                {/* Subtitle */}
                <p className="max-w-3xl mx-auto text-muted-foreground text-xl md:text-2xl leading-relaxed mb-6">
                    Crafted in limited numbers. Designed to corrupt the ordinary.
                </p>
                <p className="max-w-2xl mx-auto text-sm text-muted-foreground uppercase tracking-wider mb-16">
                    Heavy GSM Cotton • Premium Stitching • Archive Quality • Limited Edition
                </p>

                {/* CTA */}
                <Link
                    href="#collection"
                    className="group inline-flex items-center gap-4 px-12 py-6 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-500 shadow-xl"
                >
                    <span className="relative z-10">Shop Drop 01 Collection</span>
                    <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                </Link>

                {/* Stats */}
                <div className="mt-20 flex items-center justify-center gap-12">
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-foreground mb-2">8</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Pieces</p>
                    </div>
                    <div className="w-px h-12 bg-border" />
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-foreground mb-2">100</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Units Each</p>
                    </div>
                    <div className="w-px h-12 bg-border" />
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-brand mb-2">LIMITED</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Forever</p>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <div className="flex flex-col items-center gap-2">
                    <p className="text-xs text-foreground uppercase tracking-wider">Explore Collection</p>
                    <div className="w-px h-12 bg-gradient-to-b from-foreground to-transparent" />
                </div>
            </div>
        </section>
    );
}
