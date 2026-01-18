import Link from "next/link";
import { Sparkles, ArrowRight, Flame } from "lucide-react";

export function DropHero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`,
                }} />
            </div>

            {/* Animated Glow Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-[128px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center py-20">
                {/* Drop Badge with glow */}
                <div className="inline-flex items-center gap-3 px-6 py-3 border-2 border-red-600/50 bg-red-600/10 mb-12 relative">
                    <div className="absolute inset-0 bg-red-600/20 blur-xl animate-pulse" />
                    <Flame className="w-4 h-4 text-red-500 animate-pulse relative z-10" />
                    <span className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase relative z-10">
                        Drop 01 — Live Now
                    </span>
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse relative z-10" />
                </div>

                {/* Title with gradient */}
                <h1 className="text-6xl md:text-9xl lg:text-[12rem] font-heading font-black uppercase tracking-tighter leading-[0.85] mb-8">
                    <span className="block text-white">Corruption</span>
                    <span className="block bg-gradient-to-r from-red-500 via-white to-red-500 bg-clip-text text-transparent animate-pulse">
                        Series
                    </span>
                </h1>

                {/* Animated divider */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                    <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                </div>

                {/* Subtitle */}
                <p className="max-w-3xl mx-auto text-zinc-400 text-xl md:text-2xl leading-relaxed mb-6">
                    Crafted in limited numbers. Designed to corrupt the ordinary.
                </p>
                <p className="max-w-2xl mx-auto text-sm text-zinc-600 uppercase tracking-wider mb-16">
                    Heavy GSM Cotton • Premium Stitching • Archive Quality • Limited Edition
                </p>

                {/* CTA with premium hover */}
                <Link
                    href="#collection"
                    className="group inline-flex items-center gap-4 px-12 py-6 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-500 relative overflow-hidden shadow-2xl"
                >
                    <span className="relative z-10">Shop Drop 01 Collection</span>
                    <div className="absolute inset-0 bg-black transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    <ArrowRight className="w-5 h-5 relative z-10 transform group-hover:translate-x-2 transition-transform" />
                </Link>

                {/* Stats */}
                <div className="mt-20 flex items-center justify-center gap-12">
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-white mb-2">8</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Pieces</p>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-white mb-2">100</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Units Each</p>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                        <p className="text-4xl font-mono font-black text-red-500 mb-2">LIMITED</p>
                        <p className="text-xs text-zinc-600 uppercase tracking-wider">Forever</p>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <div className="flex flex-col items-center gap-2">
                    <p className="text-xs text-white uppercase tracking-wider">Explore Collection</p>
                    <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
                </div>
            </div>
        </section>
    );
}
