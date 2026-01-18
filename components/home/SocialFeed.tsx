"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, ExternalLink } from "lucide-react";

// Mock Social Images
const SOCIAL_POSTS = [
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2787&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=1888&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1887&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506634572416-48cdfe530110?q=80&w=1885&auto=format&fit=crop",
];

export function SocialFeed() {
    return (
        <section className="py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`
                    ,
                    backgroundSize: "40px 40px"
                }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center mb-16 text-center">
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-white blur-xl animate-pulse opacity-20" />
                        <Instagram className="w-12 h-12 text-white relative z-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter mb-4">
                        Worn By The Few
                    </h2>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                        <p className="text-sm text-zinc-500 tracking-[0.2em] uppercase">
                            @korrupt_official
                        </p>
                        <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1">
                    {SOCIAL_POSTS.map((src, i) => (
                        <div key={i} className="relative aspect-square group overflow-hidden bg-zinc-900">
                            <Image
                                src={src}
                                alt={`Social post ${i}`}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                className="object-cover transition-all duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-4">
                                <div className="flex items-center gap-2 text-white">
                                    <Instagram className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">View Post</span>
                                    <ExternalLink className="w-3 h-3" />
                                </div>
                            </div>
                            {/* Glow border on hover */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/50 transition-all duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link
                        href="https://instagram.com"
                        target="_blank"
                        className="group inline-flex items-center gap-4 px-10 py-4 border-2 border-white/20 text-white text-sm font-bold tracking-widest uppercase hover:border-white hover:bg-white hover:text-black transition-all duration-500 relative overflow-hidden"
                    >
                        <Instagram className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Join the Community</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    </Link>
                    <p className="mt-6 text-xs text-zinc-600 uppercase tracking-wider">
                        Follow for exclusive drops and behind-the-scenes content
                    </p>
                </div>
            </div>
        </section>
    );
}
