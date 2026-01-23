import Link from "next/link";
import Image from "next/image";

// Mock Data
const PRODUCTS = [
    {
        id: 1,
        name: "Oversized Heavy Tee",
        price: "₹4,500",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2787&auto=format&fit=crop",
        badge: "LIMITED",
    },
    {
        id: 2,
        name: "Distressed Hoodie",
        price: "₹8,900",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
        badge: "SELLING FAST",
    },
    {
        id: 3,
        name: "Tactical Cargo",
        price: "₹12,400",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2940&auto=format&fit=crop",
        badge: "DROP 01",
    },
    {
        id: 4,
        name: "Signature Cap",
        price: "₹3,200",
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=2787&auto=format&fit=crop",
        badge: null,
    },
];

function ProductCard({ product }: { product: any }) {
    return (
        <Link href={`/product/${product.id}`} className="group block space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-card border border-border shadow-sm group-hover:shadow-lg transition-shadow">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {product.badge && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-foreground text-background backdrop-blur text-[10px] font-bold tracking-widest uppercase">
                        {product.badge}
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-background/90 to-transparent">
                    <span className="text-foreground text-xs font-bold tracking-widest uppercase border-b border-foreground pb-1">Quick View</span>
                </div>
            </div>
            <div className="space-y-1">
                <h3 className="text-sm font-bold tracking-wider text-foreground group-hover:text-muted-foreground transition-colors">
                    {product.name}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">{product.price}</p>
            </div>
        </Link>
    );
}

export function FeaturedDrop() {
    return (
        <section className="py-24 bg-background border-b border-border relative z-20">
            <div className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground uppercase tracking-tighter">
                            Drop 01
                        </h2>
                        <p className="mt-2 text-muted-foreground text-sm tracking-widest uppercase">
                            Limited Edition • First Release
                        </p>
                    </div>
                    <Link href="/shop" className="hidden md:block text-sm font-bold text-foreground tracking-widest hover:text-brand transition-colors uppercase border-b border-border pb-1">
                        View All
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/shop" className="text-sm font-bold text-foreground tracking-widest hover:text-brand transition-colors uppercase border-b border-border pb-1">
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
}
