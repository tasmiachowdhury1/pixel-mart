
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Star, TrendingUp } from "lucide-react";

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

export default function TrendingProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTrendingProducts = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL;

                if (!apiUrl) {
                    throw new Error("API URL is not configured.");
                }

                const response = await fetch(
                    `${apiUrl}/api/products?limit=4&sort=best-selling`
                );

                if (!response.ok) {
                    throw new Error("Failed to load trending products.");
                }

                const data = await response.json();

                setProducts(data.products || []);
            } catch (error) {
                console.error(error);
                setError("Unable to load trending products.");
            } finally {
                setLoading(false);
            }
        };

        fetchTrendingProducts();
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Decoration: concentric rings */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -left-28 -top-24 h-72 w-72 rounded-full border-2 border-[#D9A94A]/40"
            />

            <motion.div
                animate={{ rotate: -360 }}
                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -left-12 -top-8 h-44 w-44 rounded-full border border-[#8F51EA]/25"
            />

            <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-40 top-32 h-32 w-32 rounded-full border border-[#E8CFF0]"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12"
                >
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                            <Flame size={17} />
                            What&apos;s popular
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                            Trending <span className="text-[#D9A94A]">Products</span>
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                            Discover the digital resources creators are
                            loving and buying right now.
                        </p>
                    </div>

                    <div className="mt-6 text-center">
                        <Link
                            href="/products"
                            className="group inline-flex w-fit items-center gap-2 font-semibold text-[#59349A] transition hover:text-[#BE3984]"
                        >
                            Explore Marketplace
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </motion.div>

                {/* Loading */}
                {loading && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="animate-pulse overflow-hidden rounded-2xl"
                            >
                                <div className="h-52 rounded-2xl bg-purple-100" />
                                <div className="mt-4 h-5 w-3/4 rounded bg-purple-100" />
                                <div className="mt-3 h-4 w-1/2 rounded bg-purple-100" />
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-[#FDF5F3] p-8 text-center text-[#77718B]"
                    >
                        {error}
                    </motion.p>
                )}

                {/* Products */}
                {!loading && !error && products.length > 0 && (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {products.map((product, index) => (
                            <motion.article
                                key={product._id}
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 35,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.6,
                                            ease: "easeOut",
                                        },
                                    },
                                }}
                                whileHover={{
                                    y: -8,
                                    transition: { duration: 0.25 },
                                }}
                                className="group overflow-hidden rounded-2xl border border-purple-100 bg-white transition duration-300 hover:shadow-xl"
                            >
                                {/* Image */}
                                <div className="relative h-52 overflow-hidden bg-[#FDF5F3]">
                                    <motion.img
                                        src={product.thumbnail}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                    />

                                    <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#401047] px-3 py-1.5 text-xs font-semibold text-white">
                                        <TrendingUp size={13} />
                                        Trending #{index + 1}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                        {product.category}
                                    </p>

                                    <h3 className="mb-2 line-clamp-1 text-lg font-bold text-[#401047] transition group-hover:text-[#8F51EA]">
                                        {product.name}
                                    </h3>

                                    <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-5 text-[#77718B]">
                                        {product.shortDescription}
                                    </p>

                                    <div className="mb-4 flex items-center justify-between">
                                        <motion.span
                                            whileHover={{ scale: 1.1 }}
                                            className="flex items-center gap-1 text-sm font-semibold text-[#D9A94A]"
                                        >
                                            <Star size={15} fill="currentColor" />
                                            {Number(product.averageRating || 0).toFixed(1)}
                                        </motion.span>

                                        <span className="text-xs font-medium text-[#77718B]">
                                            {product.totalSales} sales
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-purple-100 pt-4">
                                        <div className="flex flex-col">
                                            {product.discountPrice !== undefined ? (
                                                <>
                                                    <span className="text-lg font-bold text-[#401047]">
                                                        ${product.discountPrice}
                                                    </span>
                                                    <span className="text-xs text-gray-400 line-through">
                                                        ${product.price}
                                                    </span>
                                                </>
                                            ) : (
                                                <span className="text-lg font-bold text-[#401047]">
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
                            </motion.article>
                        ))}
                    </motion.div>
                )}

                {/* Empty State */}
                {!loading && !error && products.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl bg-[#FDF5F3] px-6 py-12 text-center"
                    >
                        <Flame className="mx-auto mb-3 text-[#BE3984]" size={32} />
                        <h3 className="text-xl font-bold text-[#401047]">
                            No Trending Products Yet
                        </h3>
                        <p className="mt-2 text-sm text-[#77718B]">
                            Popular products will appear here.
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
