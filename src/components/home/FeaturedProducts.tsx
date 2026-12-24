
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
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

const headingVariants = {
    hidden: { opacity: 0, y: 70 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: "easeOut" as const },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 90, scale: 0.85 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut" as const,
        },
    },
};

export default function FeaturedProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL;

                if (!apiUrl) {
                    throw new Error("API URL is not configured.");
                }

                const response = await fetch(
                    `${apiUrl}/api/products?limit=6&sort=best-selling`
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

            {/* Animated dotted grid */}
            <motion.div
                animate={{
                    backgroundPosition: ["0px 0px", "44px 44px"],
                    opacity: [0.15, 0.35, 0.15],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -right-10 -top-10 h-80 w-80 bg-[radial-gradient(#8F51EA_2px,transparent_2px)] [background-size:22px_22px]"
            />

            {/* Animated circle */}
            <motion.div
                animate={{
                    scale: [1, 1.4, 1],
                    rotate: [0, 180, 360],
                    x: [0, 25, 0],
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-16 left-4 h-20 w-20 rounded-full border-2 border-[#D9A94A]/60"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    variants={headingVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mb-12"
                >
                    <div className="mx-auto max-w-2xl text-center">
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]"
                        >
                            Handpicked for you
                        </motion.span>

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
                            <motion.span
                                whileHover={{ x: 8, scale: 1.2 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <ArrowRight size={18} />
                            </motion.span>
                        </Link>
                    </div>
                </motion.div>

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
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-2xl bg-white px-6 py-12 text-center"
                    >
                        <p className="text-[#77718B]">{error}</p>
                    </motion.div>
                )}

                {/* Product Cards */}
                {!loading && !error && products.length > 0 && (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.22,
                                    delayChildren: 0.2,
                                },
                            },
                        }}
                        className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {products.map((product) => (
                            <motion.article
                                key={product._id}
                                variants={cardVariants}
                                whileHover={{
                                    y: -14,
                                    scale: 1.035,
                                    transition: {
                                        duration: 0.3,
                                        ease: "easeOut",
                                    },
                                }}
                                className="group overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl"
                            >
                                {/* Product Image */}
                                <div className="relative h-56 overflow-hidden bg-purple-50">
                                    <motion.img
                                        src={product.thumbnail}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                        whileHover={{ scale: 1.15 }}
                                        transition={{
                                            duration: 0.7,
                                            ease: "easeOut",
                                        }}
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                                        {product.category}
                                    </span>

                                    <Link
                                        href={`/products/${product._id}`}
                                        aria-label={`View ${product.name}`}
                                        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#401047] shadow-md transition hover:bg-[#401047] hover:text-white"
                                    >
                                        <motion.span
                                            whileHover={{
                                                rotate: 45,
                                                scale: 1.3,
                                            }}
                                            transition={{ duration: 0.25 }}
                                        >
                                            <ArrowUpRight size={20} />
                                        </motion.span>
                                    </Link>
                                </div>

                                {/* Product Information */}
                                <div className="p-5">
                                    <div className="mb-3 flex items-center justify-between gap-3">
                                        <span className="text-xs font-medium text-[#8F51EA]">
                                            By {product.sellerName}
                                        </span>

                                        <motion.span
                                            whileHover={{ scale: 1.2, rotate: 8 }}
                                            className="flex items-center gap-1 text-sm font-semibold text-[#D9A94A]"
                                        >
                                            <Star size={15} fill="currentColor" />
                                            {Number(product.averageRating || 0).toFixed(1)}
                                        </motion.span>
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
                            </motion.article>
                        ))}
                    </motion.div>
                )}

                {/* Empty State */}
                {!loading && !error && products.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl bg-white px-6 py-12 text-center"
                    >
                        <h3 className="text-xl font-bold text-[#401047]">
                            No Featured Products Yet
                        </h3>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Check back soon for exciting digital products.
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
