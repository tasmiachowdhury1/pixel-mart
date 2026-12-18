
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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

    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-6 py-20 md:py-24">

            {/* Decoration: soft halo + gold glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[680px] -translate-x-1/2 rounded-full bg-[#E8CFF0]/55 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-8 h-56 w-56 rounded-full bg-[#D9A94A]/12 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 top-1/3 h-44 w-44 rounded-full bg-[#8F51EA]/10 blur-3xl" />

            {/* Accent stars */}
            <Star
                size={20}
                fill="#D9A94A"
                className="pointer-events-none absolute left-8 top-44 text-[#D9A94A] opacity-60"
            />
            <Star
                size={13}
                fill="#D9A94A"
                className="pointer-events-none absolute right-12 bottom-52 text-[#D9A94A] opacity-50"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        <MessageSquareQuote size={16} />
                        Customer Stories
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Loved by Our
                        <span className="text-[#D9A94A]"> Community</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Discover what our customers say about their
                        experience with PixelMart and the products
                        they love.
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-72 animate-pulse rounded-3xl bg-[#FDF5F3]"
                            />
                        ))}
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="rounded-3xl bg-[#FDF5F3] p-10 text-center">
                        <p className="text-red-500">{error}</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && reviews.length === 0 && (
                    <div className="rounded-3xl bg-[#FDF5F3] p-12 text-center">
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
                    </div>
                )}

                {/* Reviews */}
                {!loading && !error && reviews.length > 0 && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {reviews.map((review) => (
                            <article
                                key={review._id}
                                className="group flex h-full flex-col rounded-3xl border border-[#E8CFF0] bg-[#FDF5F3] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA]/50 hover:shadow-xl hover:shadow-[#8F51EA]/10"
                            >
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
                                        {review.rating.toFixed(1)}
                                    </span>
                                </div>

                                {/* Comment */}
                                <p className="flex-1 text-sm leading-7 text-[#77718B]">
                                    &ldquo;{review.comment}&rdquo;
                                </p>

                                {/* Product */}
                                <div className="mt-6 flex items-center gap-3 border-t border-[#E8CFF0] pt-5">
                                    {review.productImage ? (
                                        <Image
                                            src={review.productImage}
                                            alt={review.productName}
                                            width={48}
                                            height={48}
                                            className="h-12 w-12 rounded-xl object-cover"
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

                                {/* Reviewer */}
                                <div className="mt-5 flex items-center gap-3">
                                    {review.reviewerImage ? (
                                        <Image
                                            src={review.reviewerImage}
                                            alt={review.reviewerName}
                                            width={42}
                                            height={42}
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
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
