"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Ruler, Check } from "lucide-react";

export default function SizeGuidePage() {
    return (
        <main className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                            Perfect Fit
                        </p>
                        <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-foreground uppercase tracking-tighter mb-6">
                        Size Guide
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                        Find your perfect fit. All measurements are in centimeters (cm).
                    </p>
                </div>

                <div className="max-w-5xl mx-auto space-y-16">
                    {/* How to Measure */}
                    <div className="border border-border bg-card p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                How to Measure
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                { title: "Chest", desc: "Measure around the fullest part of your chest, keeping the tape horizontal." },
                                { title: "Waist", desc: "Measure around your natural waistline, keeping the tape comfortably loose." },
                                { title: "Hips", desc: "Measure around the fullest part of your hips, keeping the tape horizontal." },
                                { title: "Sleeve Length", desc: "Measure from center back neck, across shoulder, down to wrist." },
                            ].map((item) => (
                                <div key={item.title} className="group p-6 border border-border bg-background hover:border-foreground/30 transition-all duration-300">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Ruler className="w-5 h-5 text-brand" />
                                        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hoodies & Tees */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Hoodies & T-Shirts
                            </h2>
                        </div>

                        <div className="border border-border bg-card overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-background border-b border-border">
                                    <tr>
                                        <th className="p-5 text-left text-xs font-bold text-brand uppercase tracking-wider">Size</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Chest (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Length (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Sleeve (cm)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {[
                                        { size: "S", chest: "96-102", length: "69", sleeve: "63" },
                                        { size: "M", chest: "102-108", length: "72", sleeve: "65" },
                                        { size: "L", chest: "108-114", length: "75", sleeve: "67", popular: true },
                                        { size: "XL", chest: "114-120", length: "78", sleeve: "69" },
                                        { size: "XXL", chest: "120-126", length: "81", sleeve: "71" },
                                    ].map((row) => (
                                        <tr key={row.size} className="group hover:bg-card transition-colors">
                                            <td className="p-5 font-mono font-bold text-foreground text-lg flex items-center gap-3">
                                                {row.size}
                                                {row.popular && (
                                                    <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider bg-brand text-background uppercase">Most Popular</span>
                                                )}
                                            </td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.chest}</td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.length}</td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.sleeve}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pants */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Pants
                            </h2>
                        </div>

                        <div className="border border-border bg-card overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-background border-b border-border">
                                    <tr>
                                        <th className="p-5 text-left text-xs font-bold text-brand uppercase tracking-wider">Size</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Waist (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Hip (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Inseam (cm)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {[
                                        { size: "S/30", waist: "76-81", hip: "96-102", inseam: "76" },
                                        { size: "M/32", waist: "81-86", hip: "102-108", inseam: "81", popular: true },
                                        { size: "L/34", waist: "86-91", hip: "108-114", inseam: "86" },
                                        { size: "XL/36", waist: "91-97", hip: "114-120", inseam: "86" },
                                        { size: "XXL/38", waist: "97-102", hip: "120-126", inseam: "86" },
                                    ].map((row) => (
                                        <tr key={row.size} className="group hover:bg-card transition-colors">
                                            <td className="p-5 font-mono font-bold text-foreground text-lg flex items-center gap-3">
                                                {row.size}
                                                {row.popular && (
                                                    <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider bg-brand text-background uppercase">Most Popular</span>
                                                )}
                                            </td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.waist}</td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.hip}</td>
                                            <td className="p-5 text-right text-muted-foreground font-mono group-hover:text-foreground transition-colors">{row.inseam}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Fit Notes */}
                    <div className="border border-border bg-card p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight">
                                Fit Notes
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Oversized Fit",
                                    desc: "Most KORRUPT pieces are designed with an oversized, relaxed fit. For the intended aesthetic, choose your regular size. Size down for a fitted look."
                                },
                                {
                                    title: "Between Sizes?",
                                    desc: "We recommend sizing up for maximum comfort and the signature KORRUPT silhouette. This will ensure the proper drape and structure."
                                },
                                {
                                    title: "Model Reference",
                                    desc: "Product images show models wearing size L. Model: 6'0\" (183cm), Chest: 38\" (97cm), Waist: 32\" (81cm)."
                                },
                            ].map((item) => (
                                <div key={item.title} className="group p-6 border border-border bg-background hover:border-foreground/30 transition-all duration-300">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Check className="w-5 h-5 text-brand" />
                                        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center max-w-2xl mx-auto border border-border p-12 bg-card">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
                                Need Help?
                            </p>
                            <Sparkles className="w-5 h-5 text-brand animate-pulse" />
                        </div>

                        <h3 className="text-2xl font-heading font-black text-foreground uppercase tracking-tight mb-4">
                            Still Unsure About Sizing?
                        </h3>
                        <p className="text-muted-foreground mb-8">
                            Our team is here to help you find the perfect fit.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-all duration-300"
                        >
                            Contact Support
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
