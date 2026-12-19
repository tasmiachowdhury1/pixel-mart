
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare, UserRound } from "lucide-react";

interface Review {
    _id: string;
    reviewerName?: string;
    reviewerImage?: string;
    rating: number;
    comment: string;
    createdAt?: string;
}

interface ReviewsApiResponse {
    success: boolean;
    data: Review[];
    message?: string;
}

interface ProductReviewsProps {
    productId: string;
}

const sectionVariants = {
    hidden: { opacity: 0, y: 70 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" as const },
    },
};

const reviewVariants = {
    hidden: { opacity: 0, x: -60, y: 30 },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.7, ease: "easeOut" as const },
    },
};

export default function ProductReviews({
    productId,
}: ProductReviewsProps) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!productId) {
            setReviews([]);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const fetchReviews = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/product/${productId}`,
                    { signal: controller.signal }
                );

                const result: ReviewsApiResponse = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load reviews."
                    );
                }

                setReviews(Array.isArray(result.data) ? result.data : []);
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") {
                    return;
                }

                console.error("Reviews fetching error:", err);
                setError("Unable to load reviews. Please try again later.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchReviews();

        return () => controller.abort();
    }, [productId]);

    return (
        <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12 rounded-2xl border border-[#E8DDF0] bg-white p-6 sm:p-8"
        >
            <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mb-7"
            >
                <div className="mb-2 flex items-center gap-2 text-[#59349A]">
                    <motion.div
                        animate={{ rotate: [0, -12, 12, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <MessageSquare size={20} />
                    </motion.div>

                    <span className="text-sm font-semibold">
                        Customer Feedback
                    </span>
                </div>

                <h2 className="text-2xl font-bold text-[#401047]">
                    Product Reviews
                </h2>

                <p className="mt-2 text-sm text-[#62566F]">
                    See what customers think about this product.
                </p>
            </motion.div>

            {loading ? (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-8 text-center text-[#62566F]"
                >
                    Loading reviews...
                </motion.p>
            ) : error ? (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-8 text-center text-red-500"
                >
                    {error}
                </motion.p>
            ) : reviews.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-xl bg-[#FDF5F3] px-5 py-10 text-center"
                >
                    <MessageSquare
                        size={32}
                        className="mx-auto mb-3 text-[#8F51EA]"
                    />

                    <h3 className="font-semibold text-[#401047]">
                        No Reviews Yet
                    </h3>

                    <p className="mt-2 text-sm text-[#62566F]">
                        There are no customer reviews for this product yet.
                    </p>
                </motion.div>
            ) : (
                <motion.div
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.2,
                                delayChildren: 0.15,
                            },
                        },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="space-y-5"
                >
                    {reviews.map((review) => (
                        <motion.article
                            key={review._id}
                            variants={reviewVariants}
                            whileHover={{
                                x: 6,
                                transition: { duration: 0.25 },
                            }}
                            className="border-b border-[#E8DDF0] pb-5 last:border-b-0 last:pb-0"
                        >
                            <div className="flex items-start gap-4">
                                {review.reviewerImage ? (
                                    <motion.img
                                        src={review.reviewerImage}
                                        alt={review.reviewerName || "Reviewer"}
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                        whileHover={{ scale: 1.12 }}
                                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                                    />
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1E8F7] text-[#59349A]"
                                    >
                                        <UserRound size={22} />
                                    </motion.div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-semibold text-[#401047]">
                                            {review.reviewerName || "Customer"}
                                        </h3>

                                        {review.createdAt && (
                                            <span className="text-xs text-[#8C8495]">
                                                {new Date(
                                                    review.createdAt
                                                ).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-2 flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <motion.div
                                                key={star}
                                                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                                transition={{
                                                    duration: 0.35,
                                                    delay: star * 0.08,
                                                }}
                                            >
                                                <Star
                                                    size={15}
                                                    className={
                                                        star <= review.rating
                                                            ? "fill-[#F5B544] text-[#F5B544]"
                                                            : "text-[#D9D2DF]"
                                                    }
                                                />
                                            </motion.div>
                                        ))}

                                        <span className="ml-1 text-xs text-[#62566F]">
                                            {review.rating}/5
                                        </span>
                                    </div>

                                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#62566F]">
                                        {review.comment}
                                    </p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            )}
        </motion.section>
    );
}
