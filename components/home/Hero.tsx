import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">
            {/* Video Background (Placeholder) */}
            <div className="absolute inset-0 z-0 opacity-60">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544216717-3bbf52512659?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125" />
                {/* <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/hero-loop.mp4" type="video/mp4" />
        </video> */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="flex items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        <span className="px-3 py-1 border border-white/30 text-xs font-bold tracking-[0.2em] text-white/80">
                            DROP 01
                        </span>
                        <span className="w-1 h-1 bg-red-600 rounded-full animate-pulse" />
                        <span className="text-xs font-bold tracking-[0.2em] text-red-500">
                            LIVE NOW
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-9xl font-heading font-black text-white tracking-tighter uppercase leading-[0.85] mix-blend-difference animate-in fade-in zoom-in duration-1000 delay-300">
                        Built To<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                            Disrupt
                        </span>
                    </h1>

                    <div className="flex flex-col md:flex-row gap-6 justify-center pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                        <Link
                            href="/drop-01"
                            className="group relative px-8 py-4 bg-white text-black font-bold tracking-widest uppercase text-sm overflow-hidden transition-all hover:bg-gray-200"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Shop Drop 01 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link
                            href="/lookbook"
                            className="px-8 py-4 border border-white/30 text-white font-bold tracking-widest uppercase text-sm hover:bg-white/10 transition-colors"
                        >
                            Explore Lookbook
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
