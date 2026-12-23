
"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Bot,
    Loader2,
    Star,
    Package,
    ArrowUpRight,
    RefreshCw,
    SearchX,
    Quote,
    TriangleAlert,
} from "lucide-react";

interface AiRecommendation {
    id?: string;
    _id?: string;
    name: string;
    thumbnail?: string;
    category: string;
    price: number;
    discountPrice?: number;
    averageRating?: number;
    sellerName?: string;
    reason?: string;
}

interface RecommendApiResponse {
    success: boolean;
    responseType?: "products" | "help";
    recommendations?: AiRecommendation[];
    message?: string;
    answer?: string;
}

const cardVariants = {
    hidden: { opacity: 0, y: 34, scale: 0.92 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut" as const,
        },
    },
};

const contentVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: "easeOut" as const,
        },
    },
};

const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(price);

export default function AiRecommendations({
    className = "",
}: {
    className?: string;
}) {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [answer, setAnswer] = useState("");
    const [results, setResults] = useState<AiRecommendation[] | null>(null);

    const lastQuery = useRef("");
    const requestController = useRef<AbortController | null>(null);

    const runSearch = async (value: string) => {
        const keyword = value.trim();

        if (!keyword || loading) return;

        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
            setError("The API URL is not configured.");
            return;
        }

        lastQuery.current = keyword;

        setLoading(true);
        setError("");
        setMessage("");
        setAnswer("");
        setResults(null);

        const controller = new AbortController();
        requestController.current = controller;

        try {
            const response = await fetch(
                `${apiUrl.replace(/\/$/, "")}/api/ai/recommend`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        query: keyword,
                    }),
                    signal: controller.signal,
                }
            );

            const data: RecommendApiResponse = await response
                .json()
                .catch(() => ({
                    success: false,
                    message: "The server returned an invalid response.",
                }));

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                    "AI recommendations are unavailable right now."
                );
            }

            setMessage(data.message || "");

            if (data.responseType === "help") {
                setAnswer(
                    data.answer ||
                    "I can help you find digital products and understand how to purchase them on PixelMart."
                );

                setResults(null);
            } else {
                const validProducts = Array.isArray(data.recommendations)
                    ? data.recommendations.filter(
                        (product) =>
                            (product.id || product._id) &&
                            product.name &&
                            typeof product.price === "number"
                    )
                    : [];

                setResults(validProducts);
            }
        } catch (err) {
            if (err instanceof Error && err.name === "AbortError") {
                return;
            }

            setResults(null);
            setAnswer("");

            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            if (requestController.current === controller) {
                requestController.current = null;
                setLoading(false);
            }
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        runSearch(query);
    };

    const handleRetry = () => {
        if (lastQuery.current) {
            runSearch(lastQuery.current);
        }
    };

    const hasResults = results !== null && results.length > 0;
    const hasEmptyResults = results !== null && results.length === 0;

    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            aria-label="Ask PixelMart AI"
            className={`relative w-full overflow-hidden bg-[#FDF5F3] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12 ${className}`}
        >
            {/* Decorative floating sparkles */}
            <motion.div
                animate={{
                    y: [0, -22, 0],
                    rotate: [0, 18, 0],
                    opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[12%] top-12 text-[#D9A94A]/60"
                aria-hidden="true"
            >
                <Sparkles size={42} />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, 18, 0],
                    x: [0, 10, 0],
                    rotate: [0, -20, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-16 left-[8%] text-[#8F51EA]/30"
                aria-hidden="true"
            >
                <Sparkles size={32} />
            </motion.div>

            {/* Decorative rotating rings */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -left-16 top-1/3 h-40 w-40 rounded-full border border-dashed border-[#8F51EA]/20"
                aria-hidden="true"
            />

            <motion.div
                animate={{ rotate: -360 }}
                transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full border border-dashed border-[#D9A94A]/30"
                aria-hidden="true"
            />

            {/* Main container */}
            <div className="relative mx-auto w-full max-w-7xl">
                <div className="relative isolate flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#E8CFF0] bg-gradient-to-br from-[#401047] via-[#59349A] to-[#8F51EA] px-5 py-8 shadow-[0_20px_45px_rgba(64,16,71,0.15)] sm:min-h-[360px] sm:px-8 sm:py-10 lg:px-12">

                    {/* Purple panel decorations */}
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            x: [0, 35, 0],
                            y: [0, 20, 0],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#BE3984]/35 blur-3xl"
                        aria-hidden="true"
                    />

                    <motion.div
                        animate={{
                            scale: [1, 1.25, 1],
                            x: [0, -30, 0],
                            y: [0, -25, 0],
                        }}
                        transition={{
                            duration: 14,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-[#D9A94A]/25 blur-3xl"
                        aria-hidden="true"
                    />

                    <motion.div
                        animate={{
                            rotate: 360,
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            rotate: {
                                duration: 45,
                                repeat: Infinity,
                                ease: "linear",
                            },
                            scale: {
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                        className="pointer-events-none absolute -right-12 top-5 h-44 w-44 rounded-full border border-white/15"
                        aria-hidden="true"
                    />

                    <motion.div
                        animate={{
                            rotate: -360,
                            scale: [1, 0.9, 1],
                        }}
                        transition={{
                            rotate: {
                                duration: 55,
                                repeat: Infinity,
                                ease: "linear",
                            },
                            scale: {
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                        className="pointer-events-none absolute -bottom-16 left-[35%] h-36 w-36 rounded-full border border-dashed border-white/15"
                        aria-hidden="true"
                    />

                    {/* AI content */}
                    <motion.div
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        className="relative z-10 mx-auto w-full max-w-6xl"
                    >
                        {/* Header */}
                        <motion.div
                            variants={contentVariants}
                            className="flex items-start gap-4"
                        >
                            <motion.span
                                animate={{
                                    rotate: [0, 12, -12, 0],
                                    scale: [1, 1.06, 1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#FDF5F3] ring-1 ring-white/25"
                            >
                                <Bot size={24} />
                            </motion.span>

                            <div className="min-w-0">
                                <h2 className="flex flex-wrap items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
                                    Ask PixelMart AI
                                    <motion.span
                                        animate={{
                                            rotate: [0, 15, -15, 0],
                                            scale: [1, 1.2, 1],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                    >
                                        <Sparkles
                                            size={17}
                                            className="text-[#D9A94A]"
                                        />
                                    </motion.span>
                                </h2>

                                <p className="mt-1 text-sm leading-6 text-white/70">
                                    Describe what you need — our AI understands your
                                    requirements and finds matching digital products.
                                </p>
                            </div>
                        </motion.div>

                        {/* Search form */}
                        <motion.form
                            variants={contentVariants}
                            onSubmit={handleSubmit}
                            className="mt-6 flex flex-col gap-3 sm:flex-row"
                        >
                            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-white/30 bg-white p-2 pl-5 transition-all duration-300 focus-within:border-[#D9A94A] focus-within:shadow-[0_0_0_4px_rgba(217,169,74,0.25)]">
                                <Sparkles
                                    size={18}
                                    className="shrink-0 text-[#8F51EA]"
                                />

                                <input
                                    type="text"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    disabled={loading}
                                    aria-label="Describe what you need"
                                    placeholder="e.g. a minimal portfolio template for a photographer"
                                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#A18BA5] disabled:cursor-not-allowed"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={loading || !query.trim()}
                                whileHover={loading ? {} : { scale: 1.04, y: -2 }}
                                whileTap={loading ? {} : { scale: 0.96 }}
                                className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D9A94A] px-7 py-3.5 text-sm font-bold text-[#401047] shadow-[0_10px_25px_rgba(217,169,74,0.3)] transition-all duration-300 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={17} className="animate-spin" />
                                        Thinking…
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={17} />
                                        Find with AI
                                    </>
                                )}
                            </motion.button>
                        </motion.form>

                        {/* Thinking state */}
                        <AnimatePresence>
                            {loading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="mt-4 flex items-center gap-3 text-sm font-medium text-white/85"
                                >
                                    <span className="flex gap-1.5">
                                        {[0, 1, 2].map((index) => (
                                            <motion.span
                                                key={index}
                                                animate={{
                                                    opacity: [0.3, 1, 0.3],
                                                }}
                                                transition={{
                                                    duration: 1.2,
                                                    repeat: Infinity,
                                                    delay: index * 0.2,
                                                }}
                                                className="h-2 w-2 rounded-full bg-[#D9A94A]"
                                            />
                                        ))}
                                    </span>

                                    Understanding your needs and searching the marketplace…
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Error */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    role="alert"
                                    className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <p className="flex items-start gap-2.5 text-sm font-medium text-[#BE3984]">
                                        <TriangleAlert
                                            size={17}
                                            className="mt-0.5 shrink-0"
                                        />
                                        {error}
                                    </p>

                                    <motion.button
                                        type="button"
                                        onClick={handleRetry}
                                        disabled={loading}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#401047] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A] disabled:opacity-50 sm:self-auto"
                                    >
                                        <RefreshCw size={15} />
                                        Retry
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Marketplace help answer */}
                        <AnimatePresence>
                            {answer && !error && (
                                <motion.div
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mt-6 rounded-2xl border border-white/25 bg-white/10 p-5 sm:p-6"
                                >
                                    <div className="flex items-center gap-2">
                                        <Bot
                                            size={20}
                                            className="text-[#D9A94A]"
                                        />

                                        <h3 className="text-sm font-bold text-white">
                                            PixelMart AI says
                                        </h3>
                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-white/85">
                                        {answer}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Empty results */}
                        <AnimatePresence>
                            {hasEmptyResults && !error && !answer && (
                                <motion.div
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/40 bg-white/10 p-7 text-center"
                                >
                                    <SearchX
                                        size={30}
                                        className="text-[#E8CFF0]"
                                    />

                                    <p className="text-sm font-semibold text-white/90">
                                        {message ||
                                            "No matching products found. Try describing your needs differently."}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Recommendations */}
                        <AnimatePresence>
                            {hasResults && (
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mt-7"
                                >
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white/75">
                                            <Sparkles
                                                size={14}
                                                className="text-[#D9A94A]"
                                            />
                                            Picked for you
                                        </h3>

                                        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                                            {results.length}{" "}
                                            {results.length === 1
                                                ? "match"
                                                : "matches"}
                                        </span>
                                    </div>

                                    <motion.div
                                        initial="hidden"
                                        animate="visible"
                                        variants={{
                                            hidden: {},
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.1,
                                                },
                                            },
                                        }}
                                        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                                    >
                                        {results.map((product) => {
                                            const productId =
                                                product.id ?? product._id ?? "";

                                            const originalPrice =
                                                Number(product.price) || 0;

                                            const discountedPrice =
                                                product.discountPrice != null
                                                    ? Number(product.discountPrice)
                                                    : null;

                                            const hasDiscount =
                                                discountedPrice !== null &&
                                                discountedPrice >= 0 &&
                                                discountedPrice < originalPrice;

                                            const discount = hasDiscount
                                                ? Math.round(
                                                    (1 -
                                                        discountedPrice! /
                                                        originalPrice) *
                                                    100
                                                )
                                                : 0;

                                            const rating =
                                                typeof product.averageRating ===
                                                    "number" &&
                                                    product.averageRating > 0
                                                    ? product.averageRating.toFixed(1)
                                                    : "New";

                                            return (
                                                <motion.article
                                                    key={productId}
                                                    variants={cardVariants}
                                                    whileHover={{
                                                        y: -8,
                                                        transition: {
                                                            duration: 0.25,
                                                        },
                                                    }}
                                                    className="group overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-lg"
                                                >
                                                    <Link
                                                        href={`/products/${productId}`}
                                                        className="block"
                                                    >
                                                        <div className="relative aspect-[16/9] overflow-hidden bg-[#FDF5F3]">
                                                            {product.thumbnail ? (
                                                                <Image
                                                                    src={product.thumbnail}
                                                                    alt={product.name}
                                                                    fill
                                                                    unoptimized
                                                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full items-center justify-center bg-[#E8CFF0]/60">
                                                                    <Package
                                                                        size={28}
                                                                        className="text-[#59349A]"
                                                                    />
                                                                </div>
                                                            )}

                                                            <span className="absolute left-3 top-3 rounded-full border border-[#E8CFF0] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#59349A] shadow-sm backdrop-blur-sm">
                                                                {product.category}
                                                            </span>

                                                            {discount > 0 && (
                                                                <span className="absolute right-3 top-3 rounded-full bg-[#D9A94A] px-2.5 py-1 text-[11px] font-extrabold text-[#401047] shadow-sm">
                                                                    {discount}% OFF
                                                                </span>
                                                            )}
                                                        </div>

                                                        <div className="p-4">
                                                            <div className="flex items-start justify-between gap-3">
                                                                <h4 className="line-clamp-1 flex-1 text-sm font-bold text-[#401047] transition-colors group-hover:text-[#8F51EA]">
                                                                    {product.name}
                                                                </h4>

                                                                <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#FDF5F3] px-2 py-0.5 text-[11px] font-bold text-[#401047]">
                                                                    <Star
                                                                        size={11}
                                                                        className="fill-[#D9A94A] text-[#D9A94A]"
                                                                    />
                                                                    {rating}
                                                                </span>
                                                            </div>

                                                            {product.reason && (
                                                                <p className="mt-2 flex gap-1.5 text-xs italic leading-5 text-[#77718B]">
                                                                    <Quote
                                                                        size={13}
                                                                        className="mt-0.5 shrink-0 text-[#BE3984]"
                                                                    />

                                                                    <span className="line-clamp-2">
                                                                        {product.reason}
                                                                    </span>
                                                                </p>
                                                            )}

                                                            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#F0E7F2] pt-3">
                                                                <div className="flex flex-col">
                                                                    {hasDiscount ? (
                                                                        <>
                                                                            <span className="text-base font-extrabold text-[#401047]">
                                                                                {formatPrice(
                                                                                    discountedPrice!
                                                                                )}
                                                                            </span>

                                                                            <span className="text-[11px] text-[#A18BA5] line-through">
                                                                                {formatPrice(
                                                                                    originalPrice
                                                                                )}
                                                                            </span>
                                                                        </>
                                                                    ) : (
                                                                        <span className="text-base font-extrabold text-[#401047]">
                                                                            {formatPrice(
                                                                                originalPrice
                                                                            )}
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <span className="flex items-center gap-1.5 rounded-lg bg-[#401047] px-3 py-2 text-xs font-semibold text-white transition-colors duration-300 group-hover:bg-[#59349A]">
                                                                    View Details
                                                                    <ArrowUpRight
                                                                        size={13}
                                                                    />
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </motion.article>
                                            );
                                        })}
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
