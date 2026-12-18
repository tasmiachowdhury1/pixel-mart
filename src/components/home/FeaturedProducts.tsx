
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";

interface Product {
    _id: string;
    name: string;
    shortDescription: string;
    category: string;
    thumbnail: string;
    price: number;
    discountPrice?: number;
    averageRating: number;
    totalSales: number;
    sellerName: string;
}

export default function FeaturedProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/products?limit=6&sort=best-selling"
                );

                if (!response.ok) {
                    throw new Error("Failed to load featured products.");
                }

                const data = await response.json();

                setProducts(data.products || []);
            } catch (error) {
                console.error(error);
                setError("Unable to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Decoration: dotted grid */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-80 w-80 bg-[radial-gradient(#8F51EA_1.5px,transparent_1.5px)] [background-size:22px_22px] opacity-20" />
            <div className="pointer-events-none absolute bottom-16 left-4 h-20 w-20 rounded-full border border-[#D9A94A]/40" />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-12">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                            Handpicked for you
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                            Featured <span className="text-[#D9A94A]">Products</span>
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                            Explore popular digital products selected to
                            inspire your next creative project.
                        </p>
                    </div>

                    <div className="mt-6 text-center">
                        <Link
                            href="/products"
                            className="group inline-flex w-fit items-center gap-2 font-semibold text-[#59349A] transition hover:text-[#BE3984]"
                        >
                            Explore All Products
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse overflow-hidden rounded-2xl bg-white"
                            >
                                <div className="h-56 bg-purple-100" />

                                <div className="space-y-3 p-5">
                                    <div className="h-4 w-1/3 rounded bg-purple-100" />
                                    <div className="h-5 w-3/4 rounded bg-purple-100" />
                                    <div className="h-4 w-full rounded bg-purple-100" />
                                    <div className="h-8 w-1/2 rounded bg-purple-100" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="rounded-2xl bg-white px-6 py-12 text-center">
                        <p className="text-[#77718B]">{error}</p>
                    </div>
                )}

                {/* Product Cards */}
                {!loading && !error && products.length > 0 && (
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <article
                                key={product._id}
                                className="group overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Product Image */}
                                <div className="relative h-56 overflow-hidden bg-purple-50">
                                    <img
                                        src={product.thumbnail}
                                        alt={product.name}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                                        {product.category}
                                    </span>

                                    <Link
                                        href={`/products/${product._id}`}
                                        aria-label={`View ${product.name}`}
                                        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#401047] shadow-md transition hover:bg-[#401047] hover:text-white"
                                    >
                                        <ArrowUpRight size={20} />
                                    </Link>
                                </div>

                                {/* Product Information */}
                                <div className="p-5">
                                    <div className="mb-3 flex items-center justify-between gap-3">
                                        <span className="text-xs font-medium text-[#8F51EA]">
                                            By {product.sellerName}
                                        </span>

                                        <span className="flex items-center gap-1 text-sm font-semibold text-[#D9A94A]">
                                            <Star size={15} fill="currentColor" />
                                            {Number(product.averageRating || 0).toFixed(1)}
                                        </span>
                                    </div>

                                    <h3 className="mb-2 line-clamp-1 text-lg font-bold text-[#401047] transition group-hover:text-[#8F51EA]">
                                        {product.name}
                                    </h3>

                                    <p className="mb-5 line-clamp-2 min-h-10 text-sm leading-5 text-[#77718B]">
                                        {product.shortDescription}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-purple-100 pt-4">
                                        <div className="flex items-center gap-2">
                                            {product.discountPrice !== undefined ? (
                                                <>
                                                    <span className="text-xl font-bold text-[#401047]">
                                                        ${product.discountPrice}
                                                    </span>

                                                    <span className="text-sm text-gray-400 line-through">
                                                        ${product.price}
                                                    </span>
                                                </>
                                            ) : (
                                                <span className="text-xl font-bold text-[#401047]">
                                                    ${product.price}
                                                </span>
                                            )}
                                        </div>

                                        <Link
                                            href={`/products/${product._id}`}
                                            className="rounded-lg bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#59349A]"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && products.length === 0 && (
                    <div className="rounded-2xl bg-white px-6 py-12 text-center">
                        <h3 className="text-xl font-bold text-[#401047]">
                            No Featured Products Yet
                        </h3>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Check back soon for exciting digital products.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
