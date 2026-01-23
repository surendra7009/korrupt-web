"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Leaf, Eye } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-24 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            The Origin
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter mb-8">
                        About KORRUPT
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        We don't follow trends. We corrupt the ordinary with luxury streetwear engineered for those who <span className="text-foreground font-bold">refuse to conform</span>.
                    </p>
                </div>

                {/* Philosophy Section */}
                <section className="mb-32">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative group">
                            <div className="relative aspect-square overflow-hidden bg-card border border-border group-hover:border-foreground/30 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop"
                                    alt="Philosophy"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover scale-100 group-hover:scale-110 transition-all duration-700"
                                />

                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-foreground/20 group-hover:border-brand transition-colors" />
                            </div>
                        </div>

                        {/* Text */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                                <span className="text-sm font-bold tracking-[0.3em] text-brand uppercase">
                                    Our Philosophy
                                </span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter leading-[0.9]">
                                Built Different
                            </h2>

                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed border-l-2 border-border pl-8">
                                <p>
                                    KORRUPT was born from a simple idea: <span className="text-foreground font-bold">luxury shouldn't be defined by logos</span>, but by craftsmanship, quality, and the courage to stand apart.
                                </p>
                                <p>
                                    Every piece we create is engineered with heavyweight materials, premium stitching, and an obsessive attention to detail. This isn't fast fashion. This is archival quality designed to outlast trends.
                                </p>
                                <p className="text-sm text-brand font-mono uppercase tracking-widest">
                                    // ONCE SOLD OUT, GONE FOREVER.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Craftsmanship Section */}
                <section className="mb-32 border border-border bg-card p-12 md:p-16">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                                The Process
                            </p>
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                            Engineered to Last
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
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
                            <div key={item.num} className="group relative p-8 border border-border bg-background hover:border-foreground/30 transition-all duration-500">
                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="text-xs font-mono text-brand">{item.num}</span>
                                        <div className="w-8 h-px bg-brand/50" />
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-foreground uppercase tracking-tight mb-4 group-hover:text-brand transition-all">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{item.desc}</p>

                                    <div className="pt-6 border-t border-border">
                                        <span className="text-3xl font-mono font-black text-foreground">{item.stat}</span>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wider ml-2">{item.unit}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Values Section */}
                <section className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                            Built to <span className="text-brand">Disrupt</span>
                        </h2>
                        <p className="text-xl text-muted-foreground italic max-w-2xl mx-auto">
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
                            <div key={item.title} className="group relative p-10 border border-border bg-card hover:border-foreground/30 transition-all duration-500">
                                <div className="relative">
                                    <div className="w-16 h-16 flex items-center justify-center border border-border mb-6 group-hover:border-brand transition-colors">
                                        <item.icon className="w-8 h-8 text-foreground group-hover:text-brand transition-colors" strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-foreground uppercase tracking-tight mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="text-center max-w-4xl mx-auto border border-border p-16 bg-card">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            The Archive
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                        Explore The Collection
                    </h2>
                    <p className="text-muted-foreground mb-10 text-lg max-w-xl mx-auto">
                        Discover the pieces that define the KORRUPT aesthetic. Limited quantities, unlimited impact.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/drop-01"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
                        >
                            View Drop 01
                            <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-12 py-5 border border-border text-foreground font-bold text-sm tracking-widest uppercase hover:border-foreground hover:bg-card transition-all duration-300"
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
