import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";

export function DropStory() {
    return (
        <section className="relative py-32 bg-zinc-950 overflow-hidden">
            {/* Background Text Overlay */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden opacity-5 pointer-events-none select-none">
                <div className="text-[20vw] font-black text-white whitespace-nowrap leading-none animate-marquee">
                    BUILT FOR THE OUTLIERS — BUILT FOR THE OUTLIERS —
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Image Side */}
                    <div className="relative group">
                        {/* Decorative elements */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900 border-2 border-white/5 group-hover:border-white/20 transition-all duration-500">
                            <Image
                                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop"
                                alt="Drop Story"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                            />

                            {/* Overlay info */}
                            <div className="absolute top-6 left-6 space-y-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/50 backdrop-blur border border-white/10">
                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-widest text-white uppercase">Archive Quality</span>
                                </div>
                            </div>
                        </div>

                        {/* Floating stat card */}
                        <div className="absolute -bottom-8 -right-8 w-64 p-6 bg-black border border-white/10 shadow-2xl hidden md:block">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs text-zinc-500 uppercase tracking-wider">Authentication</span>
                                <Sparkles className="w-4 h-4 text-red-500" />
                            </div>
                            <div className="space-y-1">
                                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                                    <div className="h-full w-[100%] bg-white" />
                                </div>
                                <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
                                    <span>VERIFIED</span>
                                    <span>100%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Story Text Side */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-px bg-red-500" />
                                <span className="text-sm font-bold tracking-[0.3em] text-red-500 uppercase animate-pulse">
                                    The Origin Story
                                </span>
                            </div>

                            <h2 className="text-6xl md:text-8xl font-heading font-black text-white uppercase tracking-tighter leading-[0.85]">
                                Built For<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 via-white to-zinc-500">The Outliers</span>
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg text-zinc-400 leading-relaxed max-w-xl border-l-2 border-white/10 pl-8">
                            <p>
                                Drop 01 "<span className="text-white font-bold">Corruption</span>" isn't just a collection—it's a manifesto. We stripped away the unnecessary, focused purely on structure, weight, and silhouette.
                            </p>
                            <p>
                                Engineered for those who refuse to conform. Each piece acts as armor for the modern outlier. Heavyweight French Terry. Japanese Denim. Italian Hardware.
                            </p>
                            <p className="text-sm text-red-500 font-mono text-bold uppercase tracking-widest mt-4">
                                // NO RESTOCKS. NO COMPROMISE.
                            </p>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 py-8 border-t border-b border-white/10">
                            {[
                                { label: "Material", value: "800 GSM", desc: "Heavyweight Cotton" },
                                { label: "Fit", value: "Boxy", desc: "Engineered Silhouette" },
                                { label: "Origin", value: "Seoul", desc: "Designed & Crafted" },
                            ].map((spec) => (
                                <div key={spec.label} className="group cursor-default">
                                    <h4 className="text-3xl font-heading font-bold text-white mb-1 group-hover:text-red-500 transition-colors">
                                        {spec.value}
                                    </h4>
                                    <p className="text-xs text-white font-bold uppercase tracking-wider mb-1">
                                        {spec.label}
                                    </p>
                                    <p className="text-[10px] text-zinc-600 uppercase tracking-widest">
                                        {spec.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <button className="group flex items-center gap-4 text-sm font-bold tracking-widest text-white uppercase hover:text-red-500 transition-colors">
                            Explore The Process
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
