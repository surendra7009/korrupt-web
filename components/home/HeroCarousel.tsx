"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
    {
        id: 1,
        title: "BUILT TO",
        subtitle: "DISRUPT",
        description: "Engineered for those who refuse to conform. Premium heavyweight essentials that defy the ordinary.",
        cta: "Explore Collection",
        ctaLink: "/shop",
        image: "https://images.unsplash.com/photo-1544216717-3bbf52512659?q=80&w=2940&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "DROP 01",
        subtitle: "HEAVYWEIGHT COLLECTION",
        description: "Premium 500+ GSM cotton. Built to outlast trends.",
        cta: "Shop Drop 01",
        ctaLink: "/drop-01",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2940&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "NEW ARRIVALS",
        subtitle: "BRUTALIST ESSENTIALS",
        description: "Architectural silhouettes. Uncompromising quality.",
        cta: "Explore Collection",
        ctaLink: "/shop",
        image: "https://images.unsplash.com/photo-1558769132-cb1aea8fdb1e?q=80&w=2940&auto=format&fit=crop",
    },
    {
        id: 4,
        title: "LOOKBOOK 2026",
        subtitle: "URBAN DISRUPTORS",
        description: "See the future of streetwear. Designed for outliers.",
        cta: "View Lookbook",
        ctaLink: "/lookbook",
        image: "https://images.unsplash.com/photo-1525457136159-8878648a7a0a?q=80&w=2787&auto=format&fit=crop",
    },
];

export function HeroCarousel() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(timer);
    }, [currentSlide]);

    const nextSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    const prevSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    const goToSlide = (index: number) => {
        if (!isAnimating && index !== currentSlide) {
            setIsAnimating(true);
            setCurrentSlide(index);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    return (
        <section className="relative h-screen w-full bg-background overflow-hidden">
            {/* Slides */}
            {HERO_SLIDES.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${index === currentSlide
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-105 z-0"
                        }`}
                >
                    {/* Background Image with Ken Burns Effect */}
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-linear"
                        style={{
                            backgroundImage: `url(${slide.image})`,
                            transform: index === currentSlide ? "scale(1.1)" : "scale(1)",
                        }}
                    />

                    {/* Light/Dark Mode Adaptive Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />

                    {/* Content */}
                    <div className="relative h-full container mx-auto px-6 flex items-center">
                        <div className="max-w-3xl space-y-8">
                            {/* Slide Number */}
                            <div
                                className={`flex items-center gap-4 transition-all duration-700 delay-200 ${index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <div className="w-12 h-px bg-gradient-to-r from-brand to-transparent" />
                                <span className="text-xs font-mono text-muted-foreground tracking-[0.3em] uppercase">
                                    {String(index + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
                                </span>
                            </div>

                            {/* Title with stagger animation */}
                            <div className="space-y-4">
                                <h1
                                    className={`text-6xl md:text-8xl lg:text-9xl font-heading font-black uppercase tracking-tighter leading-none transition-all duration-700 delay-300 ${index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                                        }`}
                                >
                                    <span className="text-foreground">{slide.title}</span>
                                </h1>
                                <h2
                                    className={`text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tighter leading-none text-brand transition-all duration-700 delay-500 ${index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                                        }`}
                                >
                                    {slide.subtitle}
                                </h2>
                            </div>

                            {/* Description */}
                            <p
                                className={`text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed transition-all duration-700 delay-700 ${index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                {slide.description}
                            </p>

                            {/* CTA Button with premium hover effect */}
                            <div
                                className={`transition-all duration-700 delay-900 ${index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <Link
                                    href={slide.ctaLink}
                                    className="group inline-flex items-center gap-4 px-10 py-5 bg-foreground text-background font-bold text-sm tracking-[0.2em] uppercase relative overflow-hidden"
                                >
                                    <span className="relative z-10">{slide.cta}</span>
                                    <div className="absolute inset-0 bg-brand transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                                    <span className="relative z-10 transform group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Premium Navigation Controls */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8">
                {/* Progress Bar */}
                <div className="flex items-center gap-3">
                    {HERO_SLIDES.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className="group relative h-1 w-16 bg-foreground/20 overflow-hidden"
                            aria-label={`Go to slide ${index + 1}`}
                        >
                            <div
                                className={`absolute inset-0 bg-gradient-to-r from-brand to-foreground origin-left transition-transform duration-300 ${index === currentSlide ? "scale-x-100" : "scale-x-0"
                                    }`}
                                style={{
                                    animation: index === currentSlide ? "progress 5s linear" : "none"
                                }}
                            />
                            <div className="absolute inset-0 bg-foreground opacity-0 group-hover:opacity-30 transition-opacity" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Arrow Navigation */}
            <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 border border-border bg-background/40 backdrop-blur-sm hover:bg-foreground hover:text-background transition-all group text-foreground"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 border border-border bg-background/40 backdrop-blur-sm hover:bg-foreground hover:text-background transition-all group text-foreground"
                aria-label="Next slide"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 right-12 z-20 animate-bounce">
                <div className="flex flex-col items-center gap-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider rotate-90 origin-center mb-8">Scroll</p>
                    <div className="w-px h-16 bg-gradient-to-b from-foreground/50 to-transparent" />
                </div>
            </div>

            {/* CSS for progress animation */}
            <style jsx>{`
        @keyframes progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
        </section>
    );
}
