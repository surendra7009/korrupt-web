import { ShieldCheck, Layers, Package, Clock } from "lucide-react";

const TRUST_ITEMS = [
    {
        icon: Layers,
        title: "Heavy GSM",
        desc: "Premium heavyweight cotton",
    },
    {
        icon: Clock,
        title: "Limited Drops",
        desc: "Archive pieces, never restocked",
    },
    {
        icon: ShieldCheck,
        title: "Premium Stitching",
        desc: "Guaranteed durability",
    },
    {
        icon: Package,
        title: "Made to Last",
        desc: "Engineered for longevity",
    },
];

export function TrustStrip() {
    return (
        <section className="py-16 bg-black border-b border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {TRUST_ITEMS.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center space-y-3 group">
                            <div className="p-3 rounded-full border border-white/10 group-hover:border-white/30 transition-colors">
                                <item.icon className="w-6 h-6 text-white group-hover:text-red-500 transition-colors" strokeWidth={1.5} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-widest text-white">{item.title}</h4>
                                <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
