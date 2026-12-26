"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    MessageSquare,
    Star,
    Package,
    RefreshCw,
    UserRound,
    CalendarDays,
    TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    DashboardShell,
    DashboardHeader,
    StatCard,
    SectionCard,
    LoadingBlock,
    ErrorBanner,
    EmptyState,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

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
                `/api/backend/reviews/seller-reviews`,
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

            // Array.isArray: a truthy non-array would reach `reviews.map()`
            // and throw during render.
            setReviews(Array.isArray(result.data) ? result.data : []);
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

    useEffect(
        () => defer(() => fetchReviews()),
        [fetchReviews]
    );

    const totalReviews = reviews.length;

    const averageRating =
        totalReviews > 0
            ? reviews.reduce(
                  (sum, review) => sum + (Number(review.rating) || 0),
                  0
              ) / totalReviews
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
        <DashboardShell>
            <DashboardHeader
                eyebrow="Reviews"
                title="Product Reviews"
                description="See what customers think about your products."
                icon={MessageSquare}
                backHref="/dashboard/seller"
                backLabel="Back to Dashboard"
                actions={
                    <button
                        type="button"
                        onClick={fetchReviews}
                        disabled={loading}
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Reviews
                    </button>
                }
            />

            {/* Loading */}
            {loading && (
                <LoadingBlock label="Loading your customer reviews..." />
            )}

            {/* Error */}
            {!loading && error && (
                <ErrorBanner message={error} onRetry={fetchReviews} />
            )}

            {/* Content */}
            {!loading && !error && (
                <>
                    {/* Summary Cards */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <StatCard
                            title="Total Customer Reviews"
                            value={totalReviews}
                            icon={MessageSquare}
                            color="#59349A"
                            description="All Products"
                            index={0}
                        />

                        <StatCard
                            title="Average Customer Rating"
                            value={averageRating.toFixed(1)}
                            icon={Star}
                            color="#D9A94A"
                            description="Out of 5.0"
                            index={1}
                            footer={
                                <span className="mt-3 inline-flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={13}
                                            className={
                                                star <= Math.round(averageRating)
                                                    ? "fill-[#D9A94A] text-[#D9A94A]"
                                                    : "text-[#DDD5E2]"
                                            }
                                        />
                                    ))}
                                </span>
                            }
                        />

                        <StatCard
                            title="5-Star Review Rate"
                            value={
                                totalReviews > 0
                                    ? `${Math.round(
                                        getPercentage(ratingCounts[0].count)
                                    )}%`
                                    : "0%"
                            }
                            icon={TrendingUp}
                            color="#27866A"
                            description="Customer Feedback"
                            index={2}
                        />
                    </div>

                    {/* Rating Breakdown */}
                    {totalReviews > 0 && (
                        <SectionCard
                            title="Rating Breakdown"
                            description="Understand how customers rate your products."
                            icon={Star}
                            iconClassName="bg-[#FBEBD9] text-[#C58A32]"
                            delay={0.1}
                        >
                            <div className="space-y-4">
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
                        </SectionCard>
                    )}

                    {/* Reviews List */}
                    <SectionCard
                        title="Customer Reviews"
                        description="Feedback received on your products."
                        icon={MessageSquare}
                        delay={0.16}
                        action={
                            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#59349A] ring-1 ring-inset ring-[#E8CFF0]">
                                {totalReviews} Reviews
                            </span>
                        }
                    >
                        {reviews.length === 0 ? (
                            <EmptyState
                                icon={MessageSquare}
                                title="No reviews yet"
                                description="When customers purchase and review your products, their feedback will appear here."
                                action={
                                    <Link
                                        href="/dashboard/seller/products"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                                    >
                                        <Package size={16} />
                                        View My Products
                                    </Link>
                                }
                            />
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
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A]">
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
                                                    {(Number(review.rating) ||
                                                        0).toFixed(1)}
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
                                            &ldquo;{review.comment}&rdquo;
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
                    </SectionCard>
                </>
            )}
        </DashboardShell>
    );
}
