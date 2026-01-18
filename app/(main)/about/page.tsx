"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Leaf, Eye } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`
                }} />
            </div>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[128px] animate-pulse" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-24 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            The Origin
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter mb-8 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        About KORRUPT
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
                        We don't follow trends. We corrupt the ordinary with luxury streetwear engineered for those who <span className="text-white font-bold">refuse to conform</span>.
                    </p>
                </div>

                {/* Philosophy Section */}
                <section className="mb-32">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative group">
                            {/* Glow effect */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-white/20 rounded blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative aspect-square overflow-hidden bg-zinc-950 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500">
                                <Image
                                    src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop"
                                    alt="Philosophy"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700"
                                />

                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-white/30 group-hover:border-red-500 transition-colors" />
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-white/30 group-hover:border-red-500 transition-colors" />
                            </div>
                        </div>

                        {/* Text */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                                <span className="text-sm font-bold tracking-[0.3em] text-red-500 uppercase">
                                    Our Philosophy
                                </span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter leading-[0.9]">
                                Built Different
                            </h2>

                            <div className="space-y-6 text-lg text-zinc-400 leading-relaxed border-l-2 border-white/10 pl-8">
                                <p>
                                    KORRUPT was born from a simple idea: <span className="text-white font-bold">luxury shouldn't be defined by logos</span>, but by craftsmanship, quality, and the courage to stand apart.
                                </p>
                                <p>
                                    Every piece we create is engineered with heavyweight materials, premium stitching, and an obsessive attention to detail. This isn't fast fashion. This is archival quality designed to outlast trends.
                                </p>
                                <p className="text-sm text-red-500 font-mono uppercase tracking-widest">
                                    // ONCE SOLD OUT, GONE FOREVER.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Craftsmanship Section */}
                <section className="mb-32 border-2 border-white/10 bg-zinc-950 p-12 md:p-16">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                                The Process
                            </p>
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                            Engineered to Last
                        </h2>
                        <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
                            Every KORRUPT piece undergoes rigorous quality control and is built with materials that age beautifully.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                num: "01",
                                title: "Heavy GSM Cotton",
                                desc: "500+ GSM heavyweight cotton for superior durability and structure",
                                stat: "500+",
                                unit: "GSM"
                            },
                            {
                                num: "02",
                                title: "Premium Stitching",
                                desc: "Double-needle construction and reinforced stress points",
                                stat: "2X",
                                unit: "STRENGTH"
                            },
                            {
                                num: "03",
                                title: "Limited Production",
                                desc: "Small batch manufacturing ensures attention to every detail",
                                stat: "100",
                                unit: "UNITS MAX"
                            },
                        ].map((item) => (
                            <div key={item.num} className="group relative p-8 border-2 border-white/10 bg-black hover:border-white/30 transition-all duration-500">
                                {/* Glow */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="text-xs font-mono text-red-500">{item.num}</span>
                                        <div className="w-8 h-px bg-red-500/50" />
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-white transition-all">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-zinc-500 mb-6 leading-relaxed">{item.desc}</p>

                                    <div className="pt-6 border-t border-white/10">
                                        <span className="text-3xl font-mono font-black text-white">{item.stat}</span>
                                        <span className="text-xs text-zinc-600 uppercase tracking-wider ml-2">{item.unit}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Values Section */}
                <section className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-6">
                            Built to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white">Disrupt</span>
                        </h2>
                        <p className="text-xl text-zinc-500 italic max-w-2xl mx-auto">
                            "Luxury is not about status. It's about quality, integrity, and the refusal to compromise."
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: Leaf,
                                title: "Sustainability",
                                desc: "By producing limited quantities and focusing on longevity, we reduce waste and encourage mindful consumption. Quality over quantity, always."
                            },
                            {
                                icon: Eye,
                                title: "Transparency",
                                desc: "We're honest about our materials, production process, and pricing. No inflated markup, just fair value for exceptional quality."
                            },
                        ].map((item) => (
                            <div key={item.title} className="group relative p-10 border-2 border-white/10 bg-zinc-950 hover:border-white/30 transition-all duration-500">
                                {/* Glow */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-red-500/10 to-white/10 rounded blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative">
                                    <div className="w-16 h-16 flex items-center justify-center border-2 border-white/20 mb-6 group-hover:border-red-500 transition-colors">
                                        <item.icon className="w-8 h-8 text-white group-hover:text-red-500 transition-colors" strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-tight mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="text-center max-w-4xl mx-auto border-2 border-white/10 p-16 bg-zinc-950">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            The Archive
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Explore The Collection
                    </h2>
                    <p className="text-zinc-500 mb-10 text-lg max-w-xl mx-auto">
                        Discover the pieces that define the KORRUPT aesthetic. Limited quantities, unlimited impact.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/drop-01"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
                        >
                            View Drop 01
                            <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 border-2 border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:border-white hover:bg-white/5 transition-all duration-300"
                        >
                            Shop All
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
