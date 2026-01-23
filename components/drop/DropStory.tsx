import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";

export function DropStory() {
    return (
        <section className="relative py-32 bg-background overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Image Side */}
                    <div className="relative group">
                        <div className="relative aspect-[4/5] overflow-hidden bg-card border border-border group-hover:border-foreground/30 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop"
                                alt="Drop Story"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover scale-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                            />

                            {/* Overlay info */}
                            <div className="absolute top-6 left-6 space-y-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-background/80 backdrop-blur border border-border">
                                    <div className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-widest text-foreground uppercase">Archive Quality</span>
                                </div>
                            </div>
                        </div>

                        {/* Floating stat card */}
                        <div className="absolute -bottom-8 -right-8 w-64 p-6 bg-card border border-border shadow-xl hidden md:block">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs text-muted-foreground uppercase tracking-wider">Authentication</span>
                                <Sparkles className="w-4 h-4 text-brand" />
                            </div>
                            <div className="space-y-1">
                                <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                                    <div className="h-full w-[100%] bg-foreground" />
                                </div>
                                <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-1">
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
                                <div className="w-12 h-px bg-brand" />
                                <span className="text-sm font-bold tracking-[0.3em] text-brand uppercase animate-pulse">
                                    The Origin Story
                                </span>
                            </div>

                            <h2 className="text-6xl md:text-8xl font-heading font-black text-foreground uppercase tracking-tighter leading-[0.85]">
                                Built For<br />
                                <span className="text-muted-foreground">The Outliers</span>
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-xl border-l-2 border-border pl-8">
                            <p>
                                Drop 01 "<span className="text-foreground font-bold">Corruption</span>" isn't just a collection—it's a manifesto. We stripped away the unnecessary, focused purely on structure, weight, and silhouette.
                            </p>
                            <p>
                                Engineered for those who refuse to conform. Each piece acts as armor for the modern outlier. Heavyweight French Terry. Japanese Denim. Italian Hardware.
                            </p>
                            <p className="text-sm text-brand font-mono text-bold uppercase tracking-widest mt-4">
                                // NO RESTOCKS. NO COMPROMISE.
                            </p>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 py-8 border-t border-b border-border">
                            {[
                                { label: "Material", value: "800 GSM", desc: "Heavyweight Cotton" },
                                { label: "Fit", value: "Boxy", desc: "Engineered Silhouette" },
                                { label: "Origin", value: "Seoul", desc: "Designed & Crafted" },
                            ].map((spec) => (
                                <div key={spec.label} className="group cursor-default">
                                    <h4 className="text-3xl font-heading font-bold text-foreground mb-1 group-hover:text-brand transition-colors">
                                        {spec.value}
                                    </h4>
                                    <p className="text-xs text-foreground font-bold uppercase tracking-wider mb-1">
                                        {spec.label}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                                        {spec.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <button className="group flex items-center gap-4 text-sm font-bold tracking-widest text-foreground uppercase hover:text-brand transition-colors">
                            Explore The Process
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
