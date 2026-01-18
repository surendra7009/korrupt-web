"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, X } from "lucide-react";
import Link from "next/link";

export default function AddProductPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
        stock: "",
        sizes: [] as string[],
        status: "active",
    });
    const [images, setImages] = useState<string[]>([]);

    const categories = ["Tees", "Hoodies", "Pants", "Outerwear", "Accessories"];
    const availableSizes = ["S", "M", "L", "XL", "XXL"];

    const handleSizeToggle = (size: string) => {
        setFormData((prev) => ({
            ...prev,
            sizes: prev.sizes.includes(size)
                ? prev.sizes.filter((s) => s !== size)
                : [...prev.sizes, size],
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission
        console.log("Product Data:", { ...formData, images });
        alert("Product added successfully! (Demo only)");
        router.push("/admin/products");
    };

    return (
        <main className="min-h-screen bg-black pt-24 pb-16">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-12 pb-6 border-b border-white/5">
                    <Link
                        href="/admin/products"
                        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Products
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tighter">
                        Add New Product
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl">
                    <div className="space-y-8">
                        {/* Basic Information */}
                        <div className="border border-white/10 bg-zinc-950 p-8">
                            <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6">
                                Basic Information
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                        Product Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                        placeholder="e.g., Heavyweight Hoodie - Noir"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                            Price (₹) *
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                            placeholder="8900"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                            Category *
                                        </label>
                                        <select
                                            required
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                        >
                                            <option value="">Select category</option>
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                        Description *
                                    </label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none resize-none"
                                        placeholder="Detailed product description..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Inventory & Variants */}
                        <div className="border border-white/10 bg-zinc-950 p-8">
                            <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6">
                                Inventory & Variants
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-2">
                                        Stock Quantity *
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                        className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-white/30 focus:outline-none"
                                        placeholder="50"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                        Available Sizes *
                                    </label>
                                    <div className="flex flex-wrap gap-3">
                                        {availableSizes.map((size) => (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => handleSizeToggle(size)}
                                                className={`px-6 py-3 border font-bold text-sm tracking-wider transition-colors ${formData.sizes.includes(size)
                                                        ? "bg-white text-black border-white"
                                                        : "bg-transparent text-white border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold tracking-wider text-zinc-400 uppercase mb-3">
                                        Status
                                    </label>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                value="active"
                                                checked={formData.status === "active"}
                                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-sm text-white">Active</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                value="draft"
                                                checked={formData.status === "draft"}
                                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-sm text-white">Draft</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Images */}
                        <div className="border border-white/10 bg-zinc-950 p-8">
                            <h2 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6">
                                Product Images
                            </h2>

                            <div className="space-y-4">
                                {images.length > 0 && (
                                    <div className="grid grid-cols-3 gap-4 mb-4">
                                        {images.map((img, idx) => (
                                            <div key={idx} className="relative aspect-square bg-zinc-900 border border-white/5">
                                                <button
                                                    type="button"
                                                    onClick={() => setImages(images.filter((_, i) => i !== idx))}
                                                    className="absolute top-2 right-2 p-1 bg-black/80 hover:bg-red-600/80 rounded transition-colors"
                                                >
                                                    <X className="w-4 h-4 text-white" />
                                                </button>
                                                <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
                                                    Image {idx + 1}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => setImages([...images, `image-${Date.now()}`])}
                                    className="w-full py-8 border-2 border-dashed border-white/10 hover:border-white/30 transition-colors flex flex-col items-center justify-center gap-2 text-zinc-500 hover:text-white"
                                >
                                    <Upload className="w-8 h-8" />
                                    <span className="text-sm font-bold uppercase tracking-wider">
                                        Click to upload images
                                    </span>
                                    <span className="text-xs">JPG, PNG up to 10MB</span>
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                className="flex-1 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors"
                            >
                                Add Product
                            </button>
                            <Link
                                href="/admin/products"
                                className="flex-1 py-4 border border-white/10 text-white text-center font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}
