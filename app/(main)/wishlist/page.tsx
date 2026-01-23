"use client";

import { useStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Heart } from "lucide-react";

export default function WishlistPage() {
    const { wishlist, removeFromWishlist } = useStore();

    return (
        <main className="min-h-screen bg-background pt-24 pb-16">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-12 border-b border-border pb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <Heart className="w-6 h-6 text-foreground" />
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground uppercase tracking-tighter">
                            Wishlist
                        </h1>
                    </div>
                    <p className="text-muted-foreground text-sm">
                        {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                    </p>
                </div>

                {/* Wishlist Grid */}
                {wishlist.length === 0 ? (
                    <div className="text-center py-20">
                        <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                        <p className="text-muted-foreground text-lg mb-2">Your wishlist is empty</p>
                        <p className="text-muted-foreground text-sm mb-8">
                            Save items you love to your wishlist
                        </p>
                        <Link
                            href="/shop"
                            className="inline-block px-8 py-3 bg-foreground text-background font-bold text-sm tracking-widest uppercase hover:bg-brand transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {wishlist.map((item) => (
                            <div key={item.id} className="group space-y-4">
                                <div className="relative aspect-[3/4] overflow-hidden bg-card border border-border">
                                    <Link href={`/product/${item.id}`}>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </Link>

                                    <button
                                        onClick={() => removeFromWishlist(item.id)}
                                        className="absolute top-3 right-3 p-2 bg-background/90 backdrop-blur border border-border hover:border-brand hover:bg-brand/10 transition-colors"
                                        aria-label="Remove from wishlist"
                                    >
                                        <X className="w-4 h-4 text-foreground" />
                                    </button>

                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-background/90 to-transparent">
                                        <Link
                                            href={`/product/${item.id}`}
                                            className="flex items-center justify-center gap-2 py-2 bg-foreground text-background text-xs font-bold tracking-widest uppercase hover:bg-brand transition-colors"
                                        >
                                            <ShoppingBag className="w-3 h-3" />
                                            View Product
                                        </Link>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <Link href={`/product/${item.id}`}>
                                        <h3 className="text-sm font-bold tracking-wider text-foreground group-hover:text-brand transition-colors">
                                            {item.name}
                                        </h3>
                                    </Link>
                                    <p className="text-xs text-muted-foreground font-mono">₹{item.price.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
