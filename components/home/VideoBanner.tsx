"use client";

import { useState, useRef } from "react";
import { Volume2, VolumeX, Play, Pause, Maximize2 } from "lucide-react";

export function VideoBanner() {
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);
    const [showControls, setShowControls] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleFullscreen = () => {
        if (videoRef.current) {
            if (videoRef.current.requestFullscreen) {
                videoRef.current.requestFullscreen();
            }
        }
    };

    return (
        <section
            className="relative h-screen w-full overflow-hidden bg-black group"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
        >
            {/* Video */}
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover grayscale"
                autoPlay
                loop
                muted={isMuted}
                playsInline
            >
                <source
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

            {/* Premium Text Overlay with animations */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="container mx-auto px-6 text-center space-y-8">
                    {/* Animated line */}
                    <div className="flex items-center justify-center gap-4 animate-in">
                        <div className="w-16 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                        <p className="text-xs font-bold text-zinc-500 tracking-[0.3em] uppercase">
                            Beyond Streetwear
                        </p>
                        <div className="w-16 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                    </div>

                    {/* Main Title with stagger */}
                    <h2 className="text-6xl md:text-8xl lg:text-9xl font-heading font-black uppercase tracking-tighter leading-none">
                        <span className="text-white block">Built For</span>
                        <span className="bg-gradient-to-r from-red-500 via-white to-red-500 bg-clip-text text-transparent block">
                            Disruption
                        </span>
                    </h2>

                    {/* Description */}
                    <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
                        Premium heavyweight essentials crafted for those who refuse to blend in
                    </p>
                </div>
            </div>

            {/* Video Controls - Premium Design */}
            <div className={`absolute bottom-8 left-8 flex items-center gap-4 transition-all duration-500 ${showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <button
                    onClick={toggleMute}
                    className="group/btn p-3 bg-black/80 backdrop-blur-sm border border-white/20 hover:bg-white hover:text-black transition-all"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                >
                    {isMuted ? (
                        <VolumeX className="w-5 h-5" />
                    ) : (
                        <Volume2 className="w-5 h-5" />
                    )}
                </button>

                <button
                    onClick={togglePlay}
                    className="group/btn p-3 bg-black/80 backdrop-blur-sm border border-white/20 hover:bg-white hover:text-black transition-all"
                    aria-label={isPlaying ? "Pause" : "Play"}
                >
                    {isPlaying ? (
                        <Pause className="w-5 h-5" />
                    ) : (
                        <Play className="w-5 h-5" />
                    )}
                </button>

                <button
                    onClick={toggleFullscreen}
                    className="group/btn p-3 bg-black/80 backdrop-blur-sm border border-white/20 hover:bg-white hover:text-black transition-all"
                    aria-label="Fullscreen"
                >
                    <Maximize2 className="w-5 h-5" />
                </button>

                <div className="px-4 py-2 bg-black/80 backdrop-blur-sm border border-white/20">
                    <p className="text-xs text-white font-mono tracking-wider uppercase">
                        Cinematic Experience
                    </p>
                </div>
            </div>

            {/* Corner Accents */}
            <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/20" />
            <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-white/20" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/20" />

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-60">
                <div className="flex flex-col items-center gap-2">
                    <p className="text-xs text-white uppercase tracking-wider">Scroll to Explore</p>
                    <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
                </div>
            </div>
        </section>
    );
}
