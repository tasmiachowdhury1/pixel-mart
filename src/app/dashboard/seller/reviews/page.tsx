"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    MessageSquare,
    Star,
    Package,
    Loader2,
    RefreshCw,
    UserRound,
    CalendarDays,
    TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface SellerReview {
    _id: string;
    reviewerName: string;
    reviewerImage?: string;
    rating: number;
    comment: string;
    createdAt: string;
    updatedAt?: string;
    productId: string;
    productName: string;
    productImage?: string;
}

export default function SellerReviewsPage() {
    const [reviews, setReviews] = useState<SellerReview[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchReviews = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/reviews/seller-reviews`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to load reviews.");
            }

            setReviews(result.data || []);
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchReviews();
    }, [fetchReviews]);

    const totalReviews = reviews.length;

    const averageRating =
        totalReviews > 0
            ? reviews.reduce((sum, review) => sum + review.rating, 0) /
            totalReviews
            : 0;

    const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: reviews.filter((review) => review.rating === rating).length,
    }));

    const getPercentage = (count: number) =>
        totalReviews > 0 ? (count / totalReviews) * 100 : 0;

    const formatDate = (date: string) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard/seller"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#77718B] transition hover:text-[#59349A]"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                <MessageSquare size={17} />
                                Customer Feedback
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl">
                                Product Reviews
                            </h1>

                            <p className="mt-2 text-sm text-[#77718B] sm:text-base">
                                See what customers think about your products.
                            </p>
                        </div>

                        <button
                            onClick={fetchReviews}
                            disabled={loading}
                            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F8F0FC] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh Reviews
                        </button>
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-[#E8CFF0] bg-white">
                        <Loader2
                            size={36}
                            className="animate-spin text-[#59349A]"
                        />
                        <p className="mt-4 text-sm font-medium text-[#77718B]">
                            Loading your customer reviews...
                        </p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="rounded-3xl border border-red-200 bg-white p-8 text-center">
                        <MessageSquare
                            size={36}
                            className="mx-auto text-red-400"
                        />
                        <h2 className="mt-4 text-lg font-bold text-[#401047]">
                            Couldn't load reviews
                        </h2>
                        <p className="mt-2 text-sm text-[#77718B]">
                            {error}
                        </p>
                        <button
                            onClick={fetchReviews}
                            className="mt-5 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277F]"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Content */}
                {!loading && !error && (
                    <>
                        {/* Summary Cards */}
                        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-[#F3ECFA] p-3 text-[#59349A]">
                                        <MessageSquare size={22} />
                                    </div>
                                    <span className="text-xs font-semibold text-[#77718B]">
                                        All Products
                                    </span>
                                </div>

                                <p className="mt-5 text-3xl font-bold text-[#401047]">
                                    {totalReviews}
                                </p>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    Total Customer Reviews
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-[#FFF6E5] p-3 text-[#D9A94A]">
                                        <Star size={22} />
                                    </div>
                                    <span className="text-xs font-semibold text-[#77718B]">
                                        Out of 5.0
                                    </span>
                                </div>

                                <p className="mt-5 flex items-center gap-2 text-3xl font-bold text-[#401047]">
                                    {averageRating.toFixed(1)}
                                    <Star
                                        size={22}
                                        className="fill-[#D9A94A] text-[#D9A94A]"
                                    />
                                </p>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    Average Customer Rating
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.16 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-[#EDF7F0] p-3 text-[#39875A]">
                                        <TrendingUp size={22} />
                                    </div>
                                    <span className="text-xs font-semibold text-[#77718B]">
                                        Customer Feedback
                                    </span>
                                </div>

                                <p className="mt-5 text-3xl font-bold text-[#401047]">
                                    {totalReviews > 0
                                        ? `${Math.round(
                                            getPercentage(
                                                ratingCounts[0].count
                                            )
                                        )}%`
                                        : "0%"}
                                </p>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    5-Star Review Rate
                                </p>
                            </motion.div>
                        </div>

                        {/* Rating Breakdown */}
                        {totalReviews > 0 && (
                            <div className="mb-8 rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-8">
                                <h2 className="text-xl font-bold text-[#401047]">
                                    Rating Breakdown
                                </h2>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    Understand how customers rate your products.
                                </p>

                                <div className="mt-7 space-y-4">
                                    {ratingCounts.map((item) => (
                                        <div
                                            key={item.rating}
                                            className="flex items-center gap-3 sm:gap-5"
                                        >
                                            <div className="flex w-12 shrink-0 items-center gap-1 text-sm font-semibold text-[#401047]">
                                                {item.rating}
                                                <Star
                                                    size={14}
                                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                                />
                                            </div>

                                            <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#F0EAF3]">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{
                                                        width: `${getPercentage(
                                                            item.count
                                                        )}%`,
                                                    }}
                                                    transition={{
                                                        duration: 0.7,
                                                    }}
                                                    className="h-full rounded-full bg-[#D9A94A]"
                                                />
                                            </div>

                                            <span className="w-8 text-right text-sm font-semibold text-[#77718B]">
                                                {item.count}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Reviews List */}
                        <div>
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-[#401047]">
                                        Customer Reviews
                                    </h2>
                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Feedback received on your products.
                                    </p>
                                </div>

                                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#59349A] ring-1 ring-[#E8CFF0]">
                                    {totalReviews} Reviews
                                </span>
                            </div>

                            {reviews.length === 0 ? (
                                <div className="rounded-3xl border border-dashed border-[#D9C6E4] bg-white px-6 py-16 text-center">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3ECFA] text-[#59349A]">
                                        <MessageSquare size={28} />
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold text-[#401047]">
                                        No reviews yet
                                    </h3>

                                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77718B]">
                                        When customers purchase and review your
                                        products, their feedback will appear here.
                                    </p>

                                    <Link
                                        href="/dashboard/seller/products"
                                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277F]"
                                    >
                                        <Package size={16} />
                                        View My Products
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    {reviews.map((review, index) => (
                                        <motion.div
                                            key={review._id}
                                            initial={{
                                                opacity: 0,
                                                y: 15,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            transition={{
                                                delay: index * 0.04,
                                            }}
                                            className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6"
                                        >
                                            {/* Reviewer */}
                                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                                <div className="flex items-center gap-3">
                                                    {review.reviewerImage ? (
                                                        <img
                                                            src={review.reviewerImage}
                                                            alt={review.reviewerName}
                                                            className="h-12 w-12 rounded-full border border-[#E8CFF0] object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3ECFA] text-[#59349A]">
                                                            <UserRound
                                                                size={22}
                                                            />
                                                        </div>
                                                    )}

                                                    <div>
                                                        <h3 className="font-bold text-[#401047]">
                                                            {review.reviewerName ||
                                                                "PixelMart Customer"}
                                                        </h3>

                                                        <div className="mt-1 flex items-center gap-1.5 text-xs text-[#77718B]">
                                                            <CalendarDays
                                                                size={13}
                                                            />
                                                            {formatDate(
                                                                review.createdAt
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-1">
                                                    {[1, 2, 3, 4, 5].map(
                                                        (star) => (
                                                            <Star
                                                                key={star}
                                                                size={17}
                                                                className={
                                                                    star <=
                                                                        review.rating
                                                                        ? "fill-[#D9A94A] text-[#D9A94A]"
                                                                        : "text-[#DDD5E2]"
                                                                }
                                                            />
                                                        )
                                                    )}
                                                    <span className="ml-1 text-sm font-bold text-[#401047]">
                                                        {review.rating.toFixed(
                                                            1
                                                        )}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Product */}
                                            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#FAF7FC] p-3">
                                                {review.productImage ? (
                                                    <img
                                                        src={review.productImage}
                                                        alt={review.productName}
                                                        className="h-12 w-12 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0EAF3] text-[#59349A]">
                                                        <Package size={20} />
                                                    </div>
                                                )}

                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium text-[#77718B]">
                                                        Reviewed Product
                                                    </p>
                                                    <p className="truncate text-sm font-bold text-[#401047]">
                                                        {review.productName ||
                                                            "Product"}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Comment */}
                                            <p className="mt-5 text-sm leading-7 text-[#62566F]">
                                                “{review.comment}”
                                            </p>

                                            {review.updatedAt &&
                                                new Date(
                                                    review.updatedAt
                                                ).getTime() >
                                                new Date(
                                                    review.createdAt
                                                ).getTime() && (
                                                    <p className="mt-3 text-xs text-[#9990A3]">
                                                        Edited on{" "}
                                                        {formatDate(
                                                            review.updatedAt
                                                        )}
                                                    </p>
                                                )}
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}