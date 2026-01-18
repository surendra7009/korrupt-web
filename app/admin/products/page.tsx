"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye, Package } from "lucide-react";

// Mock products
const PRODUCTS = [
    {
        id: 1,
        name: "Heavyweight Hoodie - Noir",
        price: 8900,
        stock: 12,
        category: "Hoodies",
        status: "active",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2940&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Tactical Cargo Noir",
        price: 12400,
        stock: 8,
        category: "Pants",
        status: "active",
        image: "https://images.unsplash.com/photo-1551488852-080175b92769?q=80&w=2940&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "Oversized Heavy Tee",
        price: 4500,
        stock: 0,
        category: "Tees",
        status: "out_of_stock",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2787&auto=format&fit=crop",
    },
];

export default function ProductsPage() {
    const [products] = useState(PRODUCTS);

    return (
        <div className="min-h-screen bg-black">
            <div className="p-6 md:p-8">
                {/* Header */}
                <div className="mb-12 pb-6 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tighter mb-2">
                            Products
                        </h1>
                        <p className="text-zinc-500">{products.length} total products</p>
                    </div>

                    <Link
                        href="/admin/products/add"
                        className="px-6 py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Product
                    </Link>
                </div>

                {/* Products Table */}
                <div className="border border-white/10 bg-zinc-950 overflow-hidden">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 bg-black text-xs font-bold text-zinc-500 uppercase tracking-wider">
                        <div className="col-span-4">Product</div>
                        <div className="col-span-2">Category</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-2">Stock</div>
                        <div className="col-span-1">Status</div>
                        <div className="col-span-1 text-right">Actions</div>
                    </div>

                    {/* Table Body */}
                    <div className="divide-y divide-white/5">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="grid grid-cols-12 gap-4 p-4 hover:bg-white/5 transition-colors items-center"
                            >
                                {/* Product */}
                                <div className="col-span-4 flex items-center gap-4">
                                    <div className="relative w-16 h-16 flex-shrink-0 bg-zinc-900">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">{product.name}</h3>
                                        <p className="text-xs text-zinc-600">ID: {product.id}</p>
                                    </div>
                                </div>

                                {/* Category */}
                                <div className="col-span-2">
                                    <span className="text-sm text-zinc-400">{product.category}</span>
                                </div>

                                {/* Price */}
                                <div className="col-span-2">
                                    <span className="text-sm font-mono text-white">₹{product.price.toLocaleString()}</span>
                                </div>

                                {/* Stock */}
                                <div className="col-span-2">
                                    <span className={`text-sm font-bold ${product.stock === 0 ? "text-red-500" : product.stock < 10 ? "text-yellow-500" : "text-green-500"
                                        }`}>
                                        {product.stock} units
                                    </span>
                                </div>

                                {/* Status */}
                                <div className="col-span-1">
                                    <span className={`text-xs font-bold px-2 py-1 ${product.status === "active"
                                        ? "bg-green-500/20 text-green-500"
                                        : "bg-red-500/20 text-red-500"
                                        }`}>
                                        {product.status === "active" ? "Active" : "Out of Stock"}
                                    </span>
                                </div>

                                {/* Actions */}
                                <div className="col-span-1 flex items-center justify-end gap-2">
                                    <Link
                                        href={`/product/${product.id}`}
                                        className="p-2 hover:bg-white/10 rounded transition-colors"
                                        title="View"
                                    >
                                        <Eye className="w-4 h-4 text-zinc-500" />
                                    </Link>
                                    <button
                                        className="p-2 hover:bg-white/10 rounded transition-colors"
                                        title="Edit"
                                    >
                                        <Edit className="w-4 h-4 text-zinc-500" />
                                    </button>
                                    <button
                                        className="p-2 hover:bg-red-500/20 rounded transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-4 h-4 text-zinc-500 hover:text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Empty State (if no products) */}
                {products.length === 0 && (
                    <div className="border border-white/10 bg-zinc-950 p-20 text-center">
                        <Package className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-white mb-2">No products yet</h3>
                        <p className="text-zinc-500 mb-8">Get started by adding your first product</p>
                        <button className="px-8 py-3 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors">
                            Add Product
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
