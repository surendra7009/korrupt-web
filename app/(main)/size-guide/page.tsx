"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Ruler, Check } from "lucide-react";

export default function SizeGuidePage() {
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
                <div className="mb-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                            Perfect Fit
                        </p>
                        <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-tighter mb-6 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text">
                        Size Guide
                    </h1>
                    <p className="text-zinc-500 text-lg max-w-xl mx-auto">
                        Find your perfect fit. All measurements are in centimeters (cm).
                    </p>
                </div>

                <div className="max-w-5xl mx-auto space-y-16">
                    {/* How to Measure */}
                    <div className="border-2 border-white/10 bg-zinc-950 p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight">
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
                                <div key={item.title} className="group p-6 border border-white/10 bg-black hover:border-white/30 transition-all duration-300">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Ruler className="w-5 h-5 text-red-500" />
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-zinc-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hoodies & Tees */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight">
                                Hoodies & T-Shirts
                            </h2>
                        </div>

                        <div className="border-2 border-white/10 bg-zinc-950 overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-black border-b-2 border-white/10">
                                    <tr>
                                        <th className="p-5 text-left text-xs font-bold text-red-500 uppercase tracking-wider">Size</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Chest (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Length (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Sleeve (cm)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {[
                                        { size: "S", chest: "96-102", length: "69", sleeve: "63" },
                                        { size: "M", chest: "102-108", length: "72", sleeve: "65" },
                                        { size: "L", chest: "108-114", length: "75", sleeve: "67", popular: true },
                                        { size: "XL", chest: "114-120", length: "78", sleeve: "69" },
                                        { size: "XXL", chest: "120-126", length: "81", sleeve: "71" },
                                    ].map((row) => (
                                        <tr key={row.size} className="group hover:bg-white/5 transition-colors">
                                            <td className="p-5 font-mono font-bold text-white text-lg flex items-center gap-3">
                                                {row.size}
                                                {row.popular && (
                                                    <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider bg-red-600 text-white uppercase">Most Popular</span>
                                                )}
                                            </td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.chest}</td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.length}</td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.sleeve}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pants */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight">
                                Pants
                            </h2>
                        </div>

                        <div className="border-2 border-white/10 bg-zinc-950 overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-black border-b-2 border-white/10">
                                    <tr>
                                        <th className="p-5 text-left text-xs font-bold text-red-500 uppercase tracking-wider">Size</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Waist (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Hip (cm)</th>
                                        <th className="p-5 text-right text-xs font-bold text-zinc-500 uppercase tracking-wider">Inseam (cm)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {[
                                        { size: "S/30", waist: "76-81", hip: "96-102", inseam: "76" },
                                        { size: "M/32", waist: "81-86", hip: "102-108", inseam: "81", popular: true },
                                        { size: "L/34", waist: "86-91", hip: "108-114", inseam: "86" },
                                        { size: "XL/36", waist: "91-97", hip: "114-120", inseam: "86" },
                                        { size: "XXL/38", waist: "97-102", hip: "120-126", inseam: "86" },
                                    ].map((row) => (
                                        <tr key={row.size} className="group hover:bg-white/5 transition-colors">
                                            <td className="p-5 font-mono font-bold text-white text-lg flex items-center gap-3">
                                                {row.size}
                                                {row.popular && (
                                                    <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider bg-red-600 text-white uppercase">Most Popular</span>
                                                )}
                                            </td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.waist}</td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.hip}</td>
                                            <td className="p-5 text-right text-zinc-400 font-mono group-hover:text-white transition-colors">{row.inseam}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Fit Notes */}
                    <div className="border-2 border-white/10 bg-zinc-950 p-10 md:p-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-px bg-gradient-to-r from-red-500 to-transparent" />
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight">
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
                                <div key={item.title} className="group p-6 border border-white/10 bg-black hover:border-white/30 transition-all duration-300">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Check className="w-5 h-5 text-red-500" />
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center max-w-2xl mx-auto border-2 border-white/10 p-12 bg-zinc-950">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                            <p className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase">
                                Need Help?
                            </p>
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                        </div>

                        <h3 className="text-2xl font-heading font-black text-white uppercase tracking-tight mb-4">
                            Still Unsure About Sizing?
                        </h3>
                        <p className="text-zinc-500 mb-8">
                            Our team is here to help you find the perfect fit.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-gradient-to-r hover:from-red-600 hover:to-black hover:text-white transition-all duration-300"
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
