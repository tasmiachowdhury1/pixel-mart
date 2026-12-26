
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquareQuote } from "lucide-react";

interface Review {
    _id: string;
    reviewerName: string;
    reviewerImage?: string;
    rating: number;
    comment: string;
    productName: string;
    productImage?: string;
}

export default function CustomerReviews() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/featured`
                );

                if (!response.ok) {
                    throw new Error("Unable to load customer reviews.");
                }

                const result = await response.json();
                setReviews(result.data || []);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, []);

    const cardVariants = {
        hidden: { opacity: 0, y: 35 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" as const },
        },
    };

    return (
        <section className="relative isolate overflow-hidden bg-[#FDF5F3] px-6 py-20 md:py-24">

            {/* Background Glow Effects */}

            <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#D9A94A]/20 blur-[100px]" />

            <div className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#8F51EA]/15 blur-[100px]" />

            {/* Floating Decorative Stars */}
            <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-8 top-40 text-[#D9A94A] opacity-70"
            >
                <Star size={22} fill="#D9A94A" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 12, 0], rotate: [0, -15, 0] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-12 bottom-44 text-[#D9A94A] opacity-60"
            >
                <Star size={15} fill="#D9A94A" />
            </motion.div>

            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-1/4 top-24"
            >
                <div className="h-2 w-2 rounded-full bg-[#8F51EA]" />
            </motion.div>

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white/80 px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm backdrop-blur-sm">
                        <MessageSquareQuote size={16} />
                        Customer Stories
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Loved by Our{" "}
                        <span className="text-[#D9A94A]">
                            Community
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Discover what our customers say about their
                        experience with PixelMart and the products
                        they love.
                    </p>
                </motion.div>

                {/* Loading State */}
                {loading && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.12 }}
                                className="h-72 animate-pulse rounded-3xl border border-[#E8CFF0] bg-white/90 shadow-lg shadow-[#8F51EA]/5"
                            />
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-3xl border border-[#E8CFF0] bg-white p-10 text-center shadow-lg shadow-[#8F51EA]/5"
                    >
                        <p className="text-red-500">{error}</p>
                    </motion.div>
                )}

                {/* Empty State */}
                {!loading && !error && reviews.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-3xl border border-[#E8CFF0] bg-white p-12 text-center shadow-lg shadow-[#8F51EA]/5"
                    >
                        <MessageSquareQuote
                            size={40}
                            className="mx-auto text-[#8F51EA]"
                        />

                        <h3 className="mt-4 text-xl font-bold text-[#401047]">
                            No reviews yet
                        </h3>

                        <p className="mt-2 text-[#77718B]">
                            Customer reviews will appear here once
                            buyers share their experiences.
                        </p>
                    </motion.div>
                )}

                {/* Customer Reviews */}
                {!loading && !error && reviews.length > 0 && (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {reviews.map((review) => (
                            <motion.article
                                key={review._id}
                                variants={cardVariants}
                                whileHover={{
                                    y: -9,
                                    transition: { duration: 0.25 },
                                }}
                                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-lg shadow-[#8F51EA]/5 transition-all duration-300 hover:border-[#8F51EA]/50 hover:shadow-xl hover:shadow-[#8F51EA]/15"
                            >
                                {/* Animated Top Accent */}
                                <div className="absolute left-0 top-0 h-1 w-0 bg-[#D9A94A] transition-all duration-500 group-hover:w-full" />

                                {/* Rating */}
                                <div className="mb-5 flex items-center gap-1">
                                    {Array.from({ length: 5 }).map(
                                        (_, index) => (
                                            <Star
                                                key={index}
                                                size={17}
                                                fill={
                                                    index < review.rating
                                                        ? "#D9A94A"
                                                        : "none"
                                                }
                                                className={
                                                    index < review.rating
                                                        ? "text-[#D9A94A]"
                                                        : "text-[#D9A94A]/40"
                                                }
                                            />
                                        )
                                    )}

                                    <span className="ml-2 text-sm font-bold text-[#401047]">
                                        {(Number(review.rating) || 0).toFixed(1)}
                                    </span>
                                </div>

                                {/* Review Comment */}
                                <p className="flex-1 text-sm leading-7 text-[#77718B]">
                                    &ldquo;{review.comment}&rdquo;
                                </p>

                                {/* Product Information */}
                                <div className="mt-6 flex items-center gap-3 border-t border-[#E8CFF0] pt-5">
                                    {review.productImage ? (
                                        <Image
                                            src={review.productImage}
                                            alt={review.productName}
                                            width={48}
                                            height={48}
                                            unoptimized
                                            className="h-12 w-12 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                            <MessageSquareQuote size={20} />
                                        </div>
                                    )}

                                    <div className="min-w-0">
                                        <p className="truncate text-xs font-bold text-[#401047]">
                                            {review.productName}
                                        </p>

                                        <p className="mt-1 text-xs text-[#77718B]">
                                            Purchased Product
                                        </p>
                                    </div>
                                </div>

                                {/* Reviewer Information */}
                                <div className="mt-5 flex items-center gap-3">
                                    {review.reviewerImage ? (
                                        <Image
                                            src={review.reviewerImage}
                                            alt={review.reviewerName}
                                            width={42}
                                            height={42}
                                            unoptimized
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8CFF0] font-bold text-[#59349A]">
                                            {review.reviewerName
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    )}

                                    <div>
                                        <h3 className="text-sm font-bold text-[#401047]">
                                            {review.reviewerName}
                                        </h3>

                                        <p className="text-xs text-[#77718B]">
                                            Verified Customer
                                        </p>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    );
}
