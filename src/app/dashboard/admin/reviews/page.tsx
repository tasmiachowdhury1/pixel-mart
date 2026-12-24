"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
    Star,
    MessageSquareWarning,
    Trash2,
    Loader2,
    RefreshCw,
    X,
    Filter,
    ShieldCheck,
    UserRound,
    CalendarDays,
    Package,
} from "lucide-react";
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    LoadingBlock,
    ErrorBanner,
    EmptyState,
    Pagination as PaginationBar,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

/* --------------------------------- Types --------------------------------- */

interface Review {
    reviewId: string;
    productId: string;
    productName: string;
    productImage?: string;
    reviewer: {
        name?: string;
        email?: string | null;
    };
    rating: number;
    comment?: string;
    createdAt?: string;
    updatedAt?: string;
}

type RatingFilter = "all" | "5" | "4" | "3" | "2" | "1";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ratingOptions: { label: string; value: RatingFilter }[] = [
    { label: "All Ratings", value: "all" },
    { label: "5 ★", value: "5" },
    { label: "4 ★", value: "4" },
    { label: "3 ★", value: "3" },
    { label: "2 ★", value: "2" },
    { label: "1 ★", value: "1" },
];

const PAGE_SIZE = 10;

/* -------------------------------- Helpers -------------------------------- */

function formatDate(date?: string) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function StarRating({ rating }: { rating: number }) {
    return (
        <span
            className="inline-flex items-center gap-0.5"
            aria-label={`${rating} out of 5 stars`}
        >
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={15}
                    className={
                        star <= rating
                            ? "fill-[#D9A94A] text-[#D9A94A]"
                            : "text-[#E4DEE8]"
                    }
                />
            ))}
        </span>
    );
}

/* --------------------------------- Page ---------------------------------- */

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const [rating, setRating] = useState<RatingFilter>("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [removeTarget, setRemoveTarget] = useState<Review | null>(null);
    const [removalReason, setRemovalReason] = useState("");
    const [removeLoading, setRemoveLoading] = useState(false);

    const [refreshKey, setRefreshKey] = useState(0);

    const fetchReviews = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                rating,
                page: String(page),
                limit: String(PAGE_SIZE),
            });

            const response = await fetch(
                `${API_URL}/api/admin/reviews?${params.toString()}`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to fetch reviews.");
            }

            setReviews(result.reviews || []);
            setTotal(result.total || 0);
            setTotalPages(result.totalPages || 0);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [rating, page]);

    useEffect(
        () => defer(() => fetchReviews()),
        [fetchReviews, refreshKey]
    );

    const changeRating = (next: RatingFilter) => {
        setRating(next);
        setPage(1);
    };

    const closeRemoveModal = () => {
        if (removeLoading) return;

        setRemoveTarget(null);
        setRemovalReason("");
    };

    const submitRemoval = async () => {
        if (!removeTarget) return;

        const reason = removalReason.trim();

        if (!reason) {
            toast.error("A removal reason is required.");
            return;
        }

        try {
            setRemoveLoading(true);

            const response = await fetch(
                `${API_URL}/api/admin/reviews/${removeTarget.reviewId}`,
                {
                    method: "DELETE",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ reason }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to remove the review."
                );
            }

            toast.success("Review removed successfully.");

            setRemoveTarget(null);
            setRemovalReason("");
            setRefreshKey((key) => key + 1);
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to remove the review."
            );
        } finally {
            setRemoveLoading(false);
        }
    };

    return (
        <DashboardShell>
            {/* Header */}
            <DashboardHeader
                eyebrow="ADMIN CONTROL CENTER"
                title="Review Moderation"
                description="Read and moderate customer reviews across the marketplace."
                icon={MessageSquareWarning}
                backHref="/dashboard/admin"
                backLabel="Back to Dashboard"
                badge={
                    <RoleBadge
                        label="Reviews"
                        sublabel={`${total} reviews`}
                        icon={Star}
                    />
                }
            />

            {/* Filters */}
            <section className="rounded-3xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#401047]">
                            Customer Reviews
                        </h2>
                        <p className="mt-1 text-sm text-[#77718B]">
                            Remove reviews that violate marketplace rules — a
                            reason is required.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setRefreshKey((key) => key + 1)}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAFB] disabled:opacity-50 lg:self-auto"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#77718B]">
                    <Filter size={17} />
                    <span>Filter by rating</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                    {ratingOptions.map((option) => {
                        const active = rating === option.value;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => changeRating(option.value)}
                                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                                    active
                                        ? "border-[#59349A] bg-[#59349A] text-white shadow-md shadow-[#59349A]/15"
                                        : "border-[#E8CFF0] bg-white text-[#77718B] hover:border-[#8F51EA]/50 hover:bg-[#F3EAFB] hover:text-[#59349A]"
                                }`}
                            >
                                {option.label}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E7F2] pt-4">
                    <p className="text-sm text-[#77718B]">
                        Showing{" "}
                        <span className="font-bold text-[#401047]">
                            {reviews.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-bold text-[#401047]">
                            {total}
                        </span>{" "}
                        reviews
                    </p>

                    <span className="text-xs font-medium text-[#A093A8]">
                        Page {page} of {Math.max(1, totalPages)}
                    </span>
                </div>
            </section>

            {/* Review List */}
            <section className="space-y-4">
                {loading ? (
                    <LoadingBlock label="Loading reviews..." />
                ) : error ? (
                    <ErrorBanner
                        message={`Unable to load reviews — ${error}`}
                        onRetry={() => setRefreshKey((key) => key + 1)}
                    />
                ) : reviews.length === 0 ? (
                    <EmptyState
                        icon={Star}
                        title="No reviews found"
                        description={
                            rating === "all"
                                ? "There are no reviews to moderate right now."
                                : `There are no ${rating}-star reviews to display.`
                        }
                    />
                ) : (
                    <AnimatePresence mode="popLayout">
                        {reviews.map((review, index) => (
                            <motion.article
                                key={review.reviewId}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: Math.min(index * 0.04, 0.25),
                                }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#59349A]/10"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    {/* Product thumbnail */}
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F3EAFB]">
                                        {review.productImage ? (
                                            <Image
                                                src={review.productImage}
                                                alt={
                                                    review.productName ||
                                                    "Product"
                                                }
                                                fill
                                                sizes="80px"
                                                unoptimized
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-[#A58AB9]">
                                                <Package size={30} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <h3 className="break-words text-base font-bold text-[#401047]">
                                                    {review.productName}
                                                </h3>

                                                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8D8295]">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <UserRound size={14} />
                                                        {review.reviewer?.name ||
                                                            "Anonymous"}
                                                    </span>

                                                    <span className="inline-flex items-center gap-1.5">
                                                        <CalendarDays
                                                            size={14}
                                                        />
                                                        {formatDate(
                                                            review.createdAt
                                                        )}
                                                    </span>
                                                </div>
                                            </div>

                                            <StarRating
                                                rating={review.rating}
                                            />
                                        </div>

                                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#77718B]">
                                            {review.comment ||
                                                "No comment provided."}
                                        </p>

                                        <div className="mt-4 flex justify-end border-t border-[#F0E7F2] pt-4">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setRemoveTarget(review)
                                                }
                                                className="inline-flex items-center gap-2 rounded-xl border border-[#F2C9CD] px-4 py-2.5 text-sm font-semibold text-[#C34F5A] transition hover:bg-[#FCEBEC]"
                                            >
                                                <Trash2 size={16} />
                                                Remove Review
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                )}
            </section>

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
                <PaginationBar
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    className="rounded-2xl border border-[#E8CFF0] bg-white p-4"
                />
            )}

            {/* Removal Modal */}
            <AnimatePresence>
                {removeTarget && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211329]/60 p-4 backdrop-blur-sm"
                        onClick={closeRemoveModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCEBEC] text-[#C34F5A]">
                                        <ShieldCheck size={22} />
                                    </span>

                                    <div>
                                        <h2 className="text-lg font-bold text-[#401047]">
                                            Remove Review
                                        </h2>
                                        <p className="text-xs text-[#77718B]">
                                            {removeTarget.productName} ·{" "}
                                            {removeTarget.rating}★
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    disabled={removeLoading}
                                    onClick={closeRemoveModal}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A] transition hover:bg-[#E8CFF0] disabled:opacity-50"
                                    aria-label="Close removal modal"
                                >
                                    <X size={17} />
                                </button>
                            </div>

                            <div className="mt-5 rounded-xl border border-[#F0E7F2] bg-[#FDFBFD] p-4">
                                <p className="text-xs font-semibold text-[#77718B]">
                                    {removeTarget.reviewer?.name || "Anonymous"}
                                </p>
                                <p className="mt-1 line-clamp-3 text-sm text-[#401047]">
                                    {removeTarget.comment || "No comment."}
                                </p>
                            </div>

                            <div className="mt-5">
                                <label
                                    htmlFor="removalReason"
                                    className="mb-2 block text-sm font-semibold text-[#401047]"
                                >
                                    Reason for removal
                                </label>

                                <textarea
                                    id="removalReason"
                                    rows={4}
                                    maxLength={500}
                                    value={removalReason}
                                    onChange={(event) =>
                                        setRemovalReason(event.target.value)
                                    }
                                    placeholder="Explain why this review violates marketplace rules..."
                                    className="w-full resize-none rounded-xl border border-[#E8CFF0] bg-[#FDFBFD] p-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A89DAF] focus:border-[#8F51EA] focus:ring-4 focus:ring-[#8F51EA]/10"
                                />

                                <p className="mt-2 text-right text-xs text-[#9990A3]">
                                    {removalReason.length}/500 characters
                                </p>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={removeLoading}
                                    onClick={closeRemoveModal}
                                    className="rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#77718B] transition hover:bg-[#F3EAFB] disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={submitRemoval}
                                    disabled={
                                        removeLoading ||
                                        removalReason.trim().length === 0
                                    }
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#C34F5A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A93E49] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {removeLoading && (
                                        <Loader2
                                            size={16}
                                            className="animate-spin"
                                        />
                                    )}
                                    Confirm Removal
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardShell>
    );
}
