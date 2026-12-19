
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Star,
    MessageSquare,
    Pencil,
    Trash2,
    Save,
    X,
    Package,
    Loader2,
    ShoppingBag,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

interface Review {
    _id: string;
    productId: string;
    buyerId: string;
    reviewerName: string;
    rating: number;
    comment: string;
    createdAt: string;
    productName?: string;
}

interface ReviewsApiResponse {
    success: boolean;
    count?: number;
    data: Review[];
    message?: string;
}

interface ProductApiResponse {
    success: boolean;
    product?: {
        name: string;
    };
}

export default function BuyerReviewsPage() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editRating, setEditRating] = useState(5);
    const [editComment, setEditComment] = useState("");
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL
        ?.trim()
        .replace(/\/+$/, "");

    // Fetch reviews belonging to the logged-in buyer
    const fetchReviews = useCallback(async () => {
        if (!apiUrl) {
            toast.error("API URL is missing.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `${apiUrl}/api/reviews/my-reviews`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result: ReviewsApiResponse = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load your reviews."
                );
            }

            // Fetch product names for the reviews
            const reviewsWithProducts = await Promise.all(
                (result.data || []).map(async (review) => {
                    try {
                        const productResponse = await fetch(
                            `${apiUrl}/api/products/${encodeURIComponent(
                                String(review.productId)
                            )}`,
                            { cache: "no-store" }
                        );

                        const productResult: ProductApiResponse =
                            await productResponse.json();

                        return {
                            ...review,
                            productName:
                                productResult.product?.name ||
                                "Product no longer available",
                        };
                    } catch {
                        return {
                            ...review,
                            productName: "Product no longer available",
                        };
                    }
                })
            );

            setReviews(reviewsWithProducts);
        } catch (error) {
            console.error("Fetch reviews error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load reviews."
            );
        } finally {
            setLoading(false);
        }
    }, [apiUrl]);

    useEffect(() => {
        if (isPending) return;

        if (!session?.user) {
            router.replace("/login");
            return;
        }

        fetchReviews();
    }, [session, isPending, router, fetchReviews]);

    // Start editing a review
    const handleEdit = (review: Review) => {
        setEditingId(review._id);
        setEditRating(review.rating);
        setEditComment(review.comment);
    };

    // Update review
    const handleUpdate = async (reviewId: string) => {
        if (!editComment.trim()) {
            toast.error("Please write a review comment.");
            return;
        }

        if (editComment.trim().length > 1000) {
            toast.error("Your review cannot exceed 1000 characters.");
            return;
        }

        if (!apiUrl) {
            toast.error("API URL is missing.");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(
                `${apiUrl}/api/reviews/${encodeURIComponent(reviewId)}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        rating: editRating,
                        comment: editComment.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to update review."
                );
            }

            toast.success("Review updated successfully!");
            setEditingId(null);
            await fetchReviews();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete review
    const handleDelete = async (reviewId: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmed) return;

        if (!apiUrl) {
            toast.error("API URL is missing.");
            return;
        }

        try {
            setDeletingId(reviewId);

            const response = await fetch(
                `${apiUrl}/api/reviews/${encodeURIComponent(reviewId)}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to delete review."
                );
            }

            setReviews((previous) =>
                previous.filter((review) => review._id !== reviewId)
            );

            toast.success("Review deleted successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setDeletingId(null);
        }
    };

    if (isPending || loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3]">
                <Loader2
                    size={42}
                    className="animate-spin text-[#59349A]"
                />
            </main>
        );
    }

    if (!session?.user) return null;

    return (
        <main className="min-h-screen bg-[#FDF5F3] px-5 py-10 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-9"
                >
                    <Link
                        href="/dashboard/buyer"
                        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A] transition hover:text-[#401047]"
                    >
                        <ArrowLeft size={17} />
                        Back to Dashboard
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                            <MessageSquare size={23} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-extrabold text-[#401047] sm:text-4xl">
                                My Reviews
                            </h1>

                            <p className="mt-1 text-sm text-[#77718B]">
                                Manage the reviews you've written.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Review count */}
                <div className="mb-7 rounded-2xl border border-[#E8CFF0] bg-white p-5">
                    <p className="text-sm text-[#77718B]">
                        Total reviews
                    </p>

                    <h2 className="mt-1 text-3xl font-extrabold text-[#401047]">
                        {reviews.length}
                    </h2>
                </div>

                {/* Reviews */}
                {reviews.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-3xl border border-[#E8CFF0] bg-white px-6 py-16 text-center"
                    >
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]">
                            <Star size={30} />
                        </div>

                        <h2 className="mt-5 text-xl font-bold text-[#401047]">
                            No Reviews Yet
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77718B]">
                            After purchasing a product, you can share your
                            experience by writing a review.
                        </p>

                        <Link
                            href="/dashboard/buyer/purchases"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#59349A]"
                        >
                            <ShoppingBag size={17} />
                            View Purchases
                        </Link>
                    </motion.div>
                ) : (
                    <div className="space-y-5">
                        {reviews.map((review, index) => (
                            <motion.article
                                key={review._id}
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                            >
                                {/* Product and date */}
                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                    <div>
                                        <div className="flex items-center gap-2 text-xs font-semibold text-[#59349A]">
                                            <Package size={15} />
                                            Reviewed Product
                                        </div>

                                        <h2 className="mt-2 text-lg font-bold text-[#401047]">
                                            {review.productName ||
                                                "Digital Product"}
                                        </h2>
                                    </div>

                                    <p className="text-xs text-[#A69AAF]">
                                        {new Date(
                                            review.createdAt
                                        ).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric",
                                        })}
                                    </p>
                                </div>

                                {/* Rating */}
                                <div className="mt-4 flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={19}
                                            className={
                                                star <= review.rating
                                                    ? "fill-[#D9A94A] text-[#D9A94A]"
                                                    : "text-[#E8CFF0]"
                                            }
                                        />
                                    ))}

                                    <span className="ml-2 text-xs font-bold text-[#77718B]">
                                        {review.rating}/5
                                    </span>
                                </div>

                                {/* Edit form */}
                                {editingId === review._id ? (
                                    <div className="mt-5 rounded-xl bg-[#FDF5F3] p-5">
                                        <p className="mb-3 text-sm font-bold text-[#401047]">
                                            Update Your Rating
                                        </p>

                                        <div className="mb-5 flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() =>
                                                        setEditRating(star)
                                                    }
                                                    className="transition hover:scale-110"
                                                >
                                                    <Star
                                                        size={25}
                                                        className={
                                                            star <= editRating
                                                                ? "fill-[#D9A94A] text-[#D9A94A]"
                                                                : "text-[#C9BBD0]"
                                                        }
                                                    />
                                                </button>
                                            ))}
                                        </div>

                                        <textarea
                                            value={editComment}
                                            onChange={(event) =>
                                                setEditComment(event.target.value)
                                            }
                                            maxLength={1000}
                                            rows={4}
                                            placeholder="Write your review..."
                                            className="w-full resize-none rounded-xl border border-[#E8CFF0] bg-white p-4 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                                        />

                                        <p className="mt-2 text-right text-xs text-[#A69AAF]">
                                            {editComment.length}/1000
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-3">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleUpdate(review._id)
                                                }
                                                disabled={saving}
                                                className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#59349A] disabled:opacity-60"
                                            >
                                                {saving ? (
                                                    <Loader2
                                                        size={16}
                                                        className="animate-spin"
                                                    />
                                                ) : (
                                                    <Save size={16} />
                                                )}
                                                Save Changes
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setEditingId(null)
                                                }
                                                disabled={saving}
                                                className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-2.5 text-sm font-semibold text-[#59349A]"
                                            >
                                                <X size={16} />
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#62566F]">
                                        {review.comment}
                                    </p>
                                )}

                                {/* Actions */}
                                {editingId !== review._id && (
                                    <div className="mt-5 flex flex-wrap gap-3 border-t border-[#F0E7F2] pt-5">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(review)}
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-xs font-bold text-[#59349A] transition hover:bg-[#F3EAFB]"
                                        >
                                            <Pencil size={15} />
                                            Edit Review
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(review._id)
                                            }
                                            disabled={deletingId === review._id}
                                            className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                                        >
                                            {deletingId === review._id ? (
                                                <Loader2
                                                    size={15}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <Trash2 size={15} />
                                            )}
                                            Delete Review
                                        </button>
                                    </div>
                                )}
                            </motion.article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
