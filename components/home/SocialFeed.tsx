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
        <section className="py-32 bg-card relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center mb-16 text-center">
                    <div className="relative mb-6">
                        <Instagram className="w-12 h-12 text-foreground relative z-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-heading font-black text-foreground uppercase tracking-tighter mb-4">
                        Worn By The Few
                    </h2>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
                        <p className="text-sm text-muted-foreground tracking-[0.2em] uppercase">
                            @korrupt_official
                        </p>
                        <div className="w-12 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1">
                    {SOCIAL_POSTS.map((src, i) => (
                        <div key={i} className="relative aspect-square group overflow-hidden bg-card">
                            <Image
                                src={src}
                                alt={`Social post ${i}`}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                className="object-cover transition-all duration-500 group-hover:scale-110"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-4">
                                <div className="flex items-center gap-2 text-foreground">
                                    <Instagram className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">View Post</span>
                                    <ExternalLink className="w-3 h-3" />
                                </div>
                            </div>
                            {/* Border on hover */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand/50 transition-all duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link
                        href="https://instagram.com"
                        target="_blank"
                        className="group inline-flex items-center gap-4 px-10 py-4 border border-border text-foreground text-sm font-bold tracking-widest uppercase hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-500 relative overflow-hidden"
                    >
                        <Instagram className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Join the Community</span>
                    </Link>
                    <p className="mt-6 text-xs text-muted-foreground uppercase tracking-wider">
                        Follow for exclusive drops and behind-the-scenes content
                    </p>
                </div>
            </div>
        </section>
    );
}
