
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    ShoppingCart,
    Star,
    Download,
    ShieldCheck,
    Package,
} from "lucide-react";
import ProductReviews from "@/app/products/ProductReviews";
import { authClient } from "@/lib/auth-client";

interface Product {
    _id: string;
    name: string;
    slug: string;
    shortDescription?: string;
    description?: string;
    category: string;
    thumbnail: string;
    previewImages?: string[];
    price: number;
    discountPrice?: number;
    fileType: string;
    fileSize: string;
    averageRating?: number;
    totalReviews?: number;
    totalSales?: number;
    sellerId?: string;
    sellerName?: string;
    sellerImage?: string;
}

interface ProductApiResponse {
    success: boolean;
    product?: Product;
    message?: string;
}

const fadeUp = {
    hidden: { opacity: 0, y: 100, scale: 0.85 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 1, ease: "easeOut" as const },
    },
};

const slideLeft = {
    hidden: { opacity: 0, x: -200, scale: 0.75, rotate: -4 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        rotate: 0,
        transition: { duration: 1.2, ease: "easeOut" as const },
    },
};

const slideRight = {
    hidden: { opacity: 0, x: 200, scale: 0.75 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 1.2, ease: "easeOut" as const },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.7, rotate: -3 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        transition: { duration: 0.9, ease: "easeOut" as const },
    },
};

export default function ProductDetailsPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    const [product, setProduct] = useState<Product | null>(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const apiUrl = process.env.NEXT_PUBLIC_API_URL
                    ?.trim()
                    .replace(/\/+$/, "");

                if (!apiUrl) {
                    throw new Error("API URL is missing. Check your .env.local file.");
                }

                const response = await fetch(
                    `${apiUrl}/api/products/${encodeURIComponent(params.id)}`,
                    { signal: controller.signal }
                );

                const result: ProductApiResponse = await response.json();

                if (!response.ok || !result.success || !result.product) {
                    throw new Error(
                        result.message || "Product could not be found."
                    );
                }

                setProduct(result.product);

                setSelectedImage(
                    result.product.thumbnail ||
                    result.product.previewImages?.[0] ||
                    ""
                );
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") {
                    return;
                }

                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        if (params.id) {
            fetchProduct();
        }

        return () => controller.abort();
    }, [params.id]);

    // Buy Now
    const handleBuyNow = () => {
        if (isPending || !product) return;

        router.push(
            `/checkout?productId=${encodeURIComponent(product._id)}`
        );
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-[#FDF5F3] px-5 py-10 md:px-8 lg:py-14">
                <div className="mx-auto max-w-7xl">
                    <div className="h-9 w-40 animate-pulse rounded-full bg-white" />

                    <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                        <div className="space-y-4">
                            <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-white" />

                            <div className="grid grid-cols-4 gap-3">
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="aspect-square animate-pulse rounded-xl bg-white"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="h-8 w-36 animate-pulse rounded-full bg-white" />
                            <div className="h-11 w-4/5 animate-pulse rounded-xl bg-white" />
                            <div className="h-5 w-full animate-pulse rounded-lg bg-white" />
                            <div className="h-24 w-full animate-pulse rounded-2xl bg-white" />
                            <div className="h-44 w-full animate-pulse rounded-2xl bg-white" />
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (error || !product) {
        return (
            <motion.main
                initial={{ opacity: 0, scale: 0.8, y: 60 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-6 text-center"
            >
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                >
                    <Package size={30} />
                </motion.div>

                <h1 className="mt-6 text-2xl font-bold text-[#401047]">
                    Product Not Found
                </h1>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                    {error || "This product is not available."}
                </p>

                <Link
                    href="/products"
                    className="mt-7 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                >
                    Explore Products
                </Link>
            </motion.main>
        );
    }

    const images = Array.from(
        new Set(
            [product.thumbnail, ...(product.previewImages || [])].filter(
                Boolean
            )
        )
    );

    const selectedImageIndex = Math.max(
        images.indexOf(selectedImage),
        0
    );

    const hasDiscount =
        typeof product.discountPrice === "number" &&
        product.discountPrice < product.price;

    // `price` may be missing or a string straight from the API; coercing it
    // here keeps the `.toFixed(2)` calls below from throwing on render.
    const displayPrice = Number(
        hasDiscount ? product.discountPrice! : product.price
    ) || 0;

    const discountPercentage = hasDiscount
        ? Math.round(
            ((product.price - product.discountPrice!) / product.price) * 100
        )
        : 0;

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Animated Background Decorations */}
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8CFF0]/50 blur-3xl"
            />

            <motion.div
                animate={{
                    scale: [1, 1.4, 1],
                    x: [0, -40, 0],
                    y: [0, -35, 0],
                }}
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-32 top-48 h-96 w-96 rounded-full bg-[#D9A94A]/12 blur-3xl"
            />

            <section className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-14">

                {/* Back Link */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <Link
                        href="/products"
                        className="group mb-8 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:text-[#401047]"
                    >
                        <ArrowLeft
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        />
                        Back to Products
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">

                    {/* Product Images */}
                    <motion.div
                        variants={slideLeft}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div
                            initial={{ scale: 0.8, rotate: -3 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                duration: 1.2,
                                delay: 0.3,
                                ease: "easeOut",
                            }}
                            whileHover={{ y: -12, scale: 1.025 }}
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm"
                        >
                            <AnimatePresence mode="wait">
                                {selectedImage ? (
                                    <motion.div
                                        key={selectedImage}
                                        initial={{ opacity: 0, scale: 1.25 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.85 }}
                                        transition={{ duration: 0.55 }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={selectedImage}
                                            alt={product.name}
                                            fill
                                            priority
                                            unoptimized
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </motion.div>
                                ) : (
                                    <div className="flex h-full items-center justify-center">
                                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E8CFF0]">
                                            <Package
                                                size={34}
                                                className="text-[#59349A]"
                                            />
                                        </div>
                                    </div>
                                )}
                            </AnimatePresence>

                            {hasDiscount && (
                                <motion.span
                                    initial={{
                                        opacity: 0,
                                        scale: 0,
                                        rotate: -30,
                                        x: -50,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        rotate: 0,
                                        x: 0,
                                    }}
                                    transition={{
                                        delay: 1,
                                        duration: 0.8,
                                        type: "spring",
                                    }}
                                    className="absolute left-4 top-4 rounded-full bg-[#D9A94A] px-4 py-2 text-sm font-extrabold text-[#401047] shadow-md"
                                >
                                    {discountPercentage}% OFF
                                </motion.span>
                            )}

                            {images.length > 1 && (
                                <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#401047] shadow-sm backdrop-blur-sm">
                                    {selectedImageIndex + 1} / {images.length}
                                </span>
                            )}
                        </motion.div>

                        {/* Image Thumbnails */}
                        {images.length > 1 && (
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.2,
                                            delayChildren: 0.8,
                                        },
                                    },
                                }}
                                className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5"
                            >
                                {images.map((image, index) => (
                                    <motion.button
                                        key={`${image} -${index} `}
                                        variants={{
                                            hidden: {
                                                opacity: 0,
                                                y: 80,
                                                scale: 0.5,
                                                rotate: -10,
                                            },
                                            visible: {
                                                opacity: 1,
                                                y: 0,
                                                scale: 1,
                                                rotate: 0,
                                            },
                                        }}
                                        transition={{ duration: 0.7 }}
                                        whileHover={{
                                            y: -10,
                                            scale: 1.12,
                                            rotate: 2,
                                        }}
                                        whileTap={{ scale: 0.9 }}
                                        type="button"
                                        onClick={() => setSelectedImage(image)}
                                        aria-label={`View image ${index + 1} `}
                                        className={`relative aspect - square overflow - hidden rounded - xl border - 2 bg - white transition - all duration - 300 ${selectedImage === image
                                            ? "border-[#8F51EA] shadow-md"
                                            : "border-[#E8CFF0] opacity-70 hover:opacity-100"
                                            } `}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.name} preview ${index + 1} `}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Product Information */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.2,
                                    delayChildren: 0.3,
                                },
                            },
                        }}
                    >
                        <motion.div
                            variants={slideRight}
                            className="flex flex-wrap items-center gap-2.5"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm">
                                <motion.span
                                    animate={{ rotate: [0, -12, 12, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    className="flex"
                                >
                                    <Package size={14} className="text-[#BE3984]" />
                                </motion.span>
                                {product.category}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#401047] px-4 py-2 text-xs font-semibold text-white">
                                <motion.span
                                    animate={{ y: [0, -3, 0] }}
                                    transition={{
                                        duration: 2.2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    className="flex"
                                >
                                    <Download size={13} />
                                </motion.span>
                                Digital Download
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={slideRight}
                            className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#401047] md:text-4xl"
                        >
                            {product.name}
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="mt-4 text-base leading-7 text-[#77718B]"
                        >
                            {product.shortDescription}
                        </motion.p>

                        {/* Rating */}
                        <motion.div
                            variants={fadeUp}
                            className="mt-5 flex flex-wrap items-center gap-3"
                        >
                            <motion.span
                                whileHover={{ scale: 1.12, y: -4 }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-sm font-bold text-[#401047] shadow-sm"
                            >
                                <Star
                                    size={15}
                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                />
                                {(product.averageRating || 0).toFixed(1)}
                                <span className="text-xs font-medium text-[#77718B]">
                                    ({product.totalReviews || 0} reviews)
                                </span>
                            </motion.span>

                            <motion.span
                                whileHover={{ scale: 1.12, y: -4 }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-sm font-medium text-[#77718B] shadow-sm"
                            >
                                {product.totalSales || 0} sales
                            </motion.span>
                        </motion.div>

                        {/* Price */}
                        <motion.div
                            variants={cardVariants}
                            whileHover={{ y: -10, scale: 1.025 }}
                            className="mt-7 overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm"
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                        Price
                                    </p>

                                    {hasDiscount && (
                                        <span className="rounded-full bg-[#D9A94A] px-3 py-1 text-xs font-extrabold text-[#401047]">
                                            SAVE {discountPercentage}%
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                                    <motion.span
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            duration: 0.8,
                                            delay: 1.1,
                                            type: "spring",
                                        }}
                                        className="text-4xl font-extrabold text-[#401047]"
                                    >
                                        ${displayPrice.toFixed(2)}
                                    </motion.span>

                                    {hasDiscount && (
                                        <span className="text-lg text-[#A18BA5] line-through">
                                            ${(Number(product.price) || 0).toFixed(2)}
                                        </span>
                                    )}
                                </div>

                                <ul className="mt-4 space-y-2.5 text-sm text-[#77718B]">
                                    <motion.li
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5 }}
                                        whileHover={{ x: 5 }}
                                        className="flex items-center gap-2.5"
                                    >
                                        <motion.span
                                            animate={{
                                                y: [0, -2, 0],
                                            }}
                                            transition={{
                                                duration: 2.4,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                            className="flex"
                                        >
                                            <Download
                                                size={15}
                                                className="text-[#8F51EA]"
                                            />
                                        </motion.span>
                                        Instant access after purchase
                                    </motion.li>

                                    <motion.li
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.5,
                                            delay: 0.12,
                                        }}
                                        whileHover={{ x: 5 }}
                                        className="flex items-center gap-2.5"
                                    >
                                        <motion.span
                                            animate={{
                                                rotate: [0, -10, 10, 0],
                                            }}
                                            transition={{
                                                duration: 3.2,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                            className="flex"
                                        >
                                            <ShieldCheck
                                                size={15}
                                                className="text-[#8F51EA]"
                                            />
                                        </motion.span>
                                        Secure &amp; protected checkout
                                    </motion.li>
                                </ul>

                                {/* Buy Now */}
                                <motion.button
                                    type="button"
                                    onClick={handleBuyNow}
                                    disabled={isPending}
                                    whileHover={isPending ? {} : { y: -5 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A] disabled:cursor-wait disabled:opacity-60"
                                >
                                    <motion.span
                                        animate={
                                            isPending
                                                ? {}
                                                : { x: [0, 3, 0] }
                                        }
                                        transition={{
                                            duration: 1.8,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                        className="flex"
                                    >
                                        <ShoppingCart size={19} />
                                    </motion.span>
                                    {isPending
                                        ? "Checking Account..."
                                        : "Buy Now"}
                                </motion.button>

                                <p className="mt-3 text-center text-xs text-[#A18BA5]">
                                    {session?.user
                                        ? "Continue to secure checkout."
                                        : "You will be asked to log in before checkout."}
                                </p>
                            </div>
                        </motion.div>

                        {/* Product Information Cards */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: {
                                        staggerChildren: 0.25,
                                        delayChildren: 0.8,
                                    },
                                },
                            }}
                            className="mt-6 grid grid-cols-2 gap-4"
                        >
                            <motion.div
                                variants={cardVariants}
                                whileHover={{
                                    y: -12,
                                    scale: 1.07,
                                    rotate: -2,
                                }}
                                className="flex items-center gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4 shadow-sm transition-all duration-300 hover:border-[#8F51EA]"
                            >
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.12 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A] transition-colors duration-300 hover:bg-[#401047] hover:text-white"
                                >
                                    <Download size={20} />
                                </motion.div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#A18BA5]">
                                        File Type
                                    </p>
                                    <p className="truncate font-bold text-[#401047]">
                                        {product.fileType}
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                variants={cardVariants}
                                whileHover={{
                                    y: -12,
                                    scale: 1.07,
                                    rotate: 2,
                                }}
                                className="flex items-center gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4 shadow-sm transition-all duration-300 hover:border-[#8F51EA]"
                            >
                                <motion.div
                                    whileHover={{ rotate: -10, scale: 1.12 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A] transition-colors duration-300 hover:bg-[#401047] hover:text-white"
                                >
                                    <Package size={20} />
                                </motion.div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#A18BA5]">
                                        File Size
                                    </p>
                                    <p className="truncate font-bold text-[#401047]">
                                        {product.fileSize}
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Creator Information */}
                        <motion.div
                            variants={cardVariants}
                            whileHover={{ y: -10, scale: 1.025 }}
                            className="mt-6 rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                        >
                            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                Created By
                            </p>

                            <div className="flex items-center gap-4">
                                {product.sellerImage ? (
                                    <motion.div
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                        }}
                                        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-[#E8CFF0]"
                                    >
                                        <Image
                                            src={product.sellerImage}
                                            alt={product.sellerName || "Creator"}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </motion.div>
                                ) : (
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-[#E8CFF0] bg-[#FDF5F3] text-lg font-bold text-[#59349A]">
                                        {(product.sellerName || "C")
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-bold text-[#401047]">
                                        {product.sellerName || "PixelMart Creator"}
                                    </h3>
                                    <p className="text-sm text-[#77718B]">
                                        Digital Product Creator
                                    </p>
                                </div>

                                {product.sellerId && (
                                    <Link
                                        href={`/creators/${product.sellerId}`}
                                        className="group/link inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E8CFF0] px-4 py-2 text-xs font-bold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                                    >
                                        View Profile
                                        <motion.span
                                            whileHover={{ x: 6 }}
                                            transition={{ duration: 0.25 }}
                                            className="flex"
                                        >
                                            <ArrowRight size={14} />
                                        </motion.span>
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Description */}
                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1 }}
                    whileHover={{ y: -7 }}
                    className="relative mt-14 overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm md:p-9"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 1],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#E8CFF0]/50 blur-2xl"
                    />

                    <div className="relative">
                        <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                            About This Product
                            <motion.span
                                animate={{ width: [40, 75, 40] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                }}
                                className="h-1 rounded-full bg-[#D9A94A]"
                            />
                        </h2>

                        <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#77718B]">
                            {product.description || product.shortDescription}
                        </p>
                    </div>
                </motion.section>

                {/* Product Reviews */}
                <ProductReviews productId={product._id} />

                {/* Explore More */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 120,
                        scale: 0.8,
                        rotate: -2,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        rotate: 0,
                    }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                        duration: 1,
                        ease: "easeOut",
                    }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-[#E8DDF0] bg-white p-8 text-center shadow-sm"
                >
                    <motion.div
                        animate={{
                            y: [0, -12, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                    >
                        <Package size={24} />
                    </motion.div>

                    <h3 className="text-lg font-bold text-[#401047]">
                        Discover more digital products
                    </h3>

                    <p className="max-w-md text-sm leading-6 text-[#77718B]">
                        Templates, graphics, UI kits and source code — all made
                        by talented creators.
                    </p>

                    <Link
                        href="/products"
                        className="group mt-1 inline-flex items-center gap-2 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                    >
                        Explore Products
                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </motion.div>
            </section>
        </main>
    );
}
