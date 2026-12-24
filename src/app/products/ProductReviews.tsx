"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Star,
    MessageSquare,
    UserRound,
    Send,
    LoaderCircle,
    Pencil,
    Trash2,
    X,
    Save,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { defer } from "@/lib/defer";

interface Review {
    _id: string;
    buyerId?: string;
    reviewerName?: string;
    reviewerImage?: string;
    rating: number;
    comment: string;
    createdAt?: string;
    updatedAt?: string;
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
    const { data: session, isPending } = authClient.useSession();

    const currentUserId = session?.user?.id;

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // New review form
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Edit review form
    const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
    const [editRating, setEditRating] = useState(0);
    const [editHoverRating, setEditHoverRating] = useState(0);
    const [editComment, setEditComment] = useState("");
    const [updating, setUpdating] = useState(false);

    // Delete state
    const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

    // Fetch reviews
    const fetchReviews = useCallback(async (signal?: AbortSignal) => {
        if (!productId) {
            setReviews([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const apiUrl = process.env.NEXT_PUBLIC_API_URL
                ?.trim()
                .replace(/\/+$/, "");

            if (!apiUrl) {
                throw new Error("API URL is not configured.");
            }

            const response = await fetch(
                `${apiUrl}/api/reviews/product/${encodeURIComponent(productId)}`,
                {
                    signal,
                    cache: "no-store",
                }
            );

            const result: ReviewsApiResponse = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to load reviews.");
            }

            setReviews(Array.isArray(result.data) ? result.data : []);

        } catch (err) {
            if (err instanceof Error && err.name === "AbortError") {
                return;
            }

            console.error("Reviews fetching error:", err);
            setError("Unable to load reviews. Please try again later.");
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [productId]);

    useEffect(() => {
        const controller = new AbortController();

        const cancel = defer(() =>
            fetchReviews(controller.signal)
        );

        return () => {
            cancel();
            controller.abort();
        };
    }, [fetchReviews]);

    // Submit a new review
    const handleSubmitReview = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!session?.user) {
            toast.error("Please log in to write a review.");
            return;
        }

        if (rating < 1 || rating > 5) {
            toast.error("Please select a star rating.");
            return;
        }

        if (!comment.trim()) {
            toast.error("Please write your review.");
            return;
        }

        try {
            setSubmitting(true);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL
                ?.trim()
                .replace(/\/+$/, "");

            if (!apiUrl) throw new Error("API URL is not configured.");

            const response = await fetch(
                `${apiUrl}/api/reviews/product/${encodeURIComponent(productId)}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({
                        rating,
                        comment: comment.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to submit review.");
            }

            toast.success(result.message || "Your review has been submitted!");

            setRating(0);
            setHoverRating(0);
            setComment("");

            await fetchReviews();

        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Unable to submit your review."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Open edit form
    const handleStartEditing = (review: Review) => {
        setEditingReviewId(review._id);
        setEditRating(review.rating);
        setEditComment(review.comment);
        setEditHoverRating(0);
    };

    // Cancel editing
    const handleCancelEditing = () => {
        setEditingReviewId(null);
        setEditRating(0);
        setEditComment("");
        setEditHoverRating(0);
    };

    // Save edited review
    const handleUpdateReview = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!editingReviewId) return;

        if (editRating < 1 || editRating > 5) {
            toast.error("Please select a rating.");
            return;
        }

        if (!editComment.trim()) {
            toast.error("Please write your review.");
            return;
        }

        try {
            setUpdating(true);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL
                ?.trim()
                .replace(/\/+$/, "");

            if (!apiUrl) throw new Error("API URL is not configured.");

            const response = await fetch(
                `${apiUrl}/api/reviews/${encodeURIComponent(editingReviewId)}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({
                        rating: editRating,
                        comment: editComment.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to update review.");
            }

            toast.success(result.message || "Review updated successfully!");

            handleCancelEditing();
            await fetchReviews();

        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Unable to update your review."
            );
        } finally {
            setUpdating(false);
        }
    };

    // Delete review
    const handleDeleteReview = async (reviewId: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmed) return;

        try {
            setDeletingReviewId(reviewId);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL
                ?.trim()
                .replace(/\/+$/, "");

            if (!apiUrl) throw new Error("API URL is not configured.");

            const response = await fetch(
                `${apiUrl}/api/reviews/${encodeURIComponent(reviewId)}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to delete review.");
            }

            toast.success(result.message || "Review deleted successfully!");

            if (editingReviewId === reviewId) {
                handleCancelEditing();
            }

            await fetchReviews();

        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Unable to delete your review."
            );
        } finally {
            setDeletingReviewId(null);
        }
    };

    return (
        <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12 rounded-2xl border border-[#E8DDF0] bg-white p-6 sm:p-8"
        >
            {/* Heading */}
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

            {/* Write a Review */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-9 rounded-2xl border border-[#E8DDF0] bg-[#FCF9FD] p-5 sm:p-6"
            >
                <h3 className="text-lg font-bold text-[#401047]">
                    Write a Review
                </h3>

                <p className="mt-1 text-sm text-[#77718B]">
                    Share your experience with this product.
                </p>

                {isPending ? (
                    <div className="flex items-center gap-2 py-4 text-sm text-[#77718B]">
                        <LoaderCircle size={18} className="animate-spin" />
                        Checking your account...
                    </div>
                ) : !session?.user ? (
                    <div className="mt-5 rounded-xl bg-white p-5 text-center">
                        <p className="text-sm text-[#62566F]">
                            Please log in to share your experience.
                        </p>

                        <Link
                            href={`/login?callbackURL=${encodeURIComponent(`/products/${productId}`)}`}
                            className="mt-4 inline-flex rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#59349A]"
                        >
                            Log In to Review
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmitReview} className="mt-5">
                        <label className="mb-3 block text-sm font-semibold text-[#401047]">
                            Your Rating
                        </label>

                        <div className="mb-5 flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <motion.button
                                    key={star}
                                    type="button"
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.85 }}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                    aria-label={`Rate ${star} out of 5`}
                                >
                                    <Star
                                        size={30}
                                        className={
                                            star <= (hoverRating || rating)
                                                ? "fill-[#F5B544] text-[#F5B544]"
                                                : "text-[#D9D2DF]"
                                        }
                                    />
                                </motion.button>
                            ))}

                            <span className="ml-2 text-sm font-semibold text-[#59349A]">
                                {rating > 0 ? `${rating}/5` : "Select rating"}
                            </span>
                        </div>

                        <textarea
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            placeholder="Tell others what you liked or disliked about this product..."
                            rows={4}
                            maxLength={1000}
                            required
                            className="w-full resize-y rounded-xl border border-[#E8DDF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none transition placeholder:text-[#A69AAF] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/15"
                        />

                        <p className="mt-2 text-right text-xs text-[#8C8495]">
                            {comment.length}/1000 characters
                        </p>

                        <motion.button
                            type="submit"
                            disabled={submitting}
                            whileHover={submitting ? {} : { y: -3 }}
                            whileTap={{ scale: 0.97 }}
                            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#401047] px-6 py-3 font-semibold text-white transition hover:bg-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Send size={17} />
                                    Submit Review
                                </>
                            )}
                        </motion.button>

                        <p className="mt-3 text-xs text-[#8C8495]">
                            Only customers with a verified paid purchase can
                            submit a review. One review per product.
                        </p>
                    </form>
                )}
            </motion.div>

            {/* Reviews List */}
            <div>
                <h3 className="mb-5 text-lg font-bold text-[#401047]">
                    Customer Reviews ({reviews.length})
                </h3>

                {loading ? (
                    <p className="py-8 text-center text-[#62566F]">
                        Loading reviews...
                    </p>
                ) : error ? (
                    <p className="py-8 text-center text-red-500">
                        {error}
                    </p>
                ) : reviews.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-xl bg-[#FDF5F3] px-5 py-10 text-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: [0, -8, 0],
                                rotate: [0, 8, -8, 0],
                            }}
                            transition={{
                                y: {
                                    duration: 3.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                },
                                rotate: {
                                    duration: 3.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                },
                                default: { duration: 0.5 },
                            }}
                            className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0]"
                        >
                            <MessageSquare
                                size={32}
                                className="text-[#8F51EA]"
                            />
                        </motion.div>

                        <h3 className="font-semibold text-[#401047]">
                            No Reviews Yet
                        </h3>

                        <p className="mt-2 text-sm text-[#62566F]">
                            Be the first customer to review this product!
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
                        {reviews.map((review) => {
                            const isOwnReview =
                                !!currentUserId &&
                                review.buyerId === currentUserId;

                            const isEditing =
                                editingReviewId === review._id;

                            return (
                                <motion.article
                                    key={review._id}
                                    variants={reviewVariants}
                                    className="border-b border-[#E8DDF0] pb-5 last:border-b-0 last:pb-0"
                                >
                                    <div className="flex items-start gap-4">
                                        {review.reviewerImage ? (
                                            <motion.img
                                                src={review.reviewerImage}
                                                alt={review.reviewerName || "Reviewer"}
                                                whileHover={{ scale: 1.12 }}
                                                className="h-12 w-12 shrink-0 rounded-full object-cover"
                                            />
                                        ) : (
                                            <motion.div
                                                whileHover={{
                                                    scale: 1.12,
                                                    rotate: 8,
                                                }}
                                                transition={{ duration: 0.3 }}
                                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1E8F7] text-[#59349A]"
                                            >
                                                <UserRound size={22} />
                                            </motion.div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div>
                                                    <h3 className="font-semibold text-[#401047]">
                                                        {review.reviewerName || "Customer"}
                                                    </h3>

                                                    {isOwnReview && (
                                                        <span className="mt-1 inline-block rounded-full bg-[#F1E8F7] px-2 py-1 text-xs font-medium text-[#59349A]">
                                                            Your Review
                                                        </span>
                                                    )}
                                                </div>

                                                {review.createdAt && (
                                                    <span className="text-xs text-[#8C8495]">
                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                    </span>
                                                )}
                                            </div>

                                            {isEditing ? (
                                                <form
                                                    onSubmit={handleUpdateReview}
                                                    className="mt-4 rounded-xl bg-[#FCF9FD] p-4"
                                                >
                                                    <p className="mb-3 text-sm font-semibold text-[#401047]">
                                                        Update your rating
                                                    </p>

                                                    <div className="mb-4 flex items-center gap-2">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <button
                                                                key={star}
                                                                type="button"
                                                                onMouseEnter={() => setEditHoverRating(star)}
                                                                onMouseLeave={() => setEditHoverRating(0)}
                                                                onClick={() => setEditRating(star)}
                                                                aria-label={`Rate ${star} out of 5`}
                                                            >
                                                                <Star
                                                                    size={27}
                                                                    className={
                                                                        star <= (editHoverRating || editRating)
                                                                            ? "fill-[#F5B544] text-[#F5B544]"
                                                                            : "text-[#D9D2DF]"
                                                                    }
                                                                />
                                                            </button>
                                                        ))}
                                                    </div>

                                                    <textarea
                                                        value={editComment}
                                                        onChange={(event) => setEditComment(event.target.value)}
                                                        rows={4}
                                                        maxLength={1000}
                                                        required
                                                        className="w-full rounded-xl border border-[#E8DDF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/15"
                                                    />

                                                    <div className="mt-3 flex flex-wrap gap-3">
                                                        <button
                                                            type="submit"
                                                            disabled={updating}
                                                            className="inline-flex items-center gap-2 rounded-lg bg-[#401047] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#59349A] disabled:opacity-60"
                                                        >
                                                            {updating ? (
                                                                <LoaderCircle size={16} className="animate-spin" />
                                                            ) : (
                                                                <Save size={16} />
                                                            )}
                                                            Save Changes
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={handleCancelEditing}
                                                            disabled={updating}
                                                            className="inline-flex items-center gap-2 rounded-lg border border-[#E8DDF0] bg-white px-4 py-2 text-sm font-semibold text-[#62566F] transition hover:bg-[#F1E8F7]"
                                                        >
                                                            <X size={16} />
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </form>
                                            ) : (
                                                <>
                                                    <div className="mt-2 flex items-center gap-1">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <Star
                                                                key={star}
                                                                size={15}
                                                                className={
                                                                    star <= review.rating
                                                                        ? "fill-[#F5B544] text-[#F5B544]"
                                                                        : "text-[#D9D2DF]"
                                                                }
                                                            />
                                                        ))}

                                                        <span className="ml-1 text-xs text-[#62566F]">
                                                            {review.rating}/5
                                                        </span>
                                                    </div>

                                                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#62566F]">
                                                        {review.comment}
                                                    </p>

                                                    {isOwnReview && (
                                                        <div className="mt-4 flex flex-wrap gap-3">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleStartEditing(review)}
                                                                disabled={!!deletingReviewId}
                                                                className="inline-flex items-center gap-2 rounded-lg border border-[#E8DDF0] px-4 py-2 text-sm font-semibold text-[#59349A] transition hover:bg-[#F1E8F7] disabled:opacity-50"
                                                            >
                                                                <Pencil size={15} />
                                                                Edit
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleDeleteReview(review._id)}
                                                                disabled={!!deletingReviewId}
                                                                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                                                            >
                                                                {deletingReviewId === review._id ? (
                                                                    <LoaderCircle size={15} className="animate-spin" />
                                                                ) : (
                                                                    <Trash2 size={15} />
                                                                )}
                                                                Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </motion.div>
                )}
            </div>
        </motion.section>
    );
}