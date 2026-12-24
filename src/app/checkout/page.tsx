
"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ShieldCheck,
    ShoppingBag,
    Package,
    LockKeyhole,
    CreditCard,
    CheckCircle2,
    Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { defer } from "@/lib/defer";

interface Product {
    _id: string;
    name: string;
    thumbnail: string;
    category: string;
    price: number;
    discountPrice?: number;
    fileType: string;
    fileSize: string;
    sellerName?: string;
}

interface ProductApiResponse {
    success: boolean;
    product?: Product;
    message?: string;
}

interface CheckoutApiResponse {
    success: boolean;
    checkoutUrl?: string;
    message?: string;
}

// Reusable animated icon
function AnimatedIcon({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            whileHover={{
                scale: 1.2,
                rotate: 10,
                transition: { duration: 0.2 },
            }}
            transition={{
                duration: 0.5,
                type: "spring",
            }}
            className={`inline-flex items-center justify-center ${className}`}
        >
            {children}
        </motion.span>
    );
}

export default function CheckoutPage() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        if (isPending) return;

        if (!session?.user) {
            router.replace(
                `/login?callbackURL=${encodeURIComponent(
                    window.location.pathname + window.location.search
                )}`
            );
            return;
        }

        const productId = new URLSearchParams(
            window.location.search
        ).get("productId");

        if (!productId) {
            defer(() => {
                setError("No product was selected.");
                setLoading(false);
            });
            return;
        }

        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL
                    ?.trim()
                    .replace(/\/+$/, "");

                if (!apiUrl) {
                    throw new Error("API URL is missing.");
                }

                const response = await fetch(
                    `${apiUrl}/api/products/${encodeURIComponent(productId)}`,
                    {
                        signal: controller.signal,
                    }
                );

                const result: ProductApiResponse = await response.json();

                if (!response.ok || !result.success || !result.product) {
                    throw new Error(
                        result.message || "Product could not be found."
                    );
                }

                setProduct(result.product);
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

        fetchProduct();

        return () => controller.abort();
    }, [session, isPending, router]);

    // Start Stripe Checkout
    const handlePayment = async () => {
        if (processing || !product) return;

        try {
            setProcessing(true);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL
                ?.trim()
                .replace(/\/+$/, "");

            if (!apiUrl) {
                throw new Error("API URL is missing.");
            }

            const response = await fetch(
                `${apiUrl}/api/orders/checkout-session`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        productId: product._id,
                    }),
                }
            );

            const result: CheckoutApiResponse = await response.json();

            if (!response.ok || !result.success || !result.checkoutUrl) {
                throw new Error(
                    result.message || "Unable to start payment."
                );
            }

            toast.success("Redirecting to secure Stripe Checkout...");

            window.location.assign(result.checkoutUrl);
        } catch (err) {
            console.error("Payment error:", err);

            toast.error(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );

            setProcessing(false);
        }
    };

    if (isPending || loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3]">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#E8CFF0] border-t-[#59349A]" />
                    <p className="mt-4 text-sm font-medium text-[#77718B]">
                        Preparing your checkout...
                    </p>
                </div>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-5 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                >
                    <Package size={30} />
                </motion.div>

                <h1 className="mt-5 text-2xl font-bold text-[#401047]">
                    Checkout Unavailable
                </h1>

                <p className="mt-2 text-sm text-[#77718B]">
                    {error || "We couldn't load this product."}
                </p>

                <Link
                    href="/products"
                    className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white hover:bg-[#59349A]"
                >
                    Explore Products
                </Link>
            </main>
        );
    }

    const displayPrice =
        typeof product.discountPrice === "number" &&
            product.discountPrice > 0 &&
            product.discountPrice < product.price
            ? product.discountPrice
            : product.price;

    const userName = session?.user?.name || "";
    const userEmail = session?.user?.email || "";

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3] px-5 py-10 md:px-8 lg:py-14">
            {/* Background decoration */}
            <motion.div
                animate={{
                    scale: [1, 1.4, 1],
                    x: [0, 40, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8CFF0]/50 blur-3xl"
            />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    y: [0, -40, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-[#D9A94A]/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl">
                {/* Back link */}
                <Link
                    href={`/products/${product._id}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] transition hover:border-[#8F51EA]"
                >
                    <AnimatedIcon>
                        <ArrowLeft
                            size={15}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                    </AnimatedIcon>
                    Back to Product
                </Link>

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mt-9"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                            <AnimatedIcon>
                                <ShoppingBag size={23} />
                            </AnimatedIcon>
                        </div>

                        <div>
                            <h1 className="text-3xl font-extrabold text-[#401047] md:text-4xl">
                                Checkout
                            </h1>
                            <p className="mt-1 text-sm text-[#77718B]">
                                Review your order before continuing.
                            </p>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
                    {/* Left side */}
                    <div className="space-y-6">
                        {/* Buyer information */}
                        <motion.section
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm md:p-8"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                    <AnimatedIcon>
                                        <CheckCircle2 size={20} />
                                    </AnimatedIcon>
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-[#401047]">
                                        Buyer Information
                                    </h2>
                                    <p className="text-xs text-[#77718B]">
                                        Your account details
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-[#77718B]">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={userName}
                                        readOnly
                                        className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] px-4 py-3 text-sm text-[#401047] outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-[#77718B]">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={userEmail}
                                        readOnly
                                        className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] px-4 py-3 text-sm text-[#401047] outline-none"
                                    />
                                </div>
                            </div>

                            <p className="mt-4 flex items-center gap-2 text-xs text-[#77718B]">
                                <AnimatedIcon>
                                    <ShieldCheck
                                        size={15}
                                        className="text-[#59349A]"
                                    />
                                </AnimatedIcon>
                                Your account information is protected.
                            </p>
                        </motion.section>

                        {/* Product summary */}
                        <motion.section
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm md:p-8"
                        >
                            <h2 className="text-lg font-bold text-[#401047]">
                                Order Details
                            </h2>

                            <div className="mt-6 flex flex-col gap-5 sm:flex-row">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] sm:w-44">
                                    <Image
                                        src={product.thumbnail}
                                        alt={product.name}
                                        fill
                                        unoptimized
                                        className="object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <span className="rounded-full bg-[#E8CFF0] px-3 py-1 text-[11px] font-bold text-[#59349A]">
                                        {product.category}
                                    </span>

                                    <h3 className="mt-3 text-lg font-bold text-[#401047]">
                                        {product.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-[#77718B]">
                                        By {product.sellerName || "PixelMart Creator"}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#77718B]">
                                        <span className="flex items-center gap-1.5">
                                            <AnimatedIcon>
                                                <Package size={14} />
                                            </AnimatedIcon>
                                            {product.fileType}
                                        </span>

                                        <span>{product.fileSize}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Payment method */}
                        <motion.section
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm md:p-8"
                        >
                            <h2 className="text-lg font-bold text-[#401047]">
                                Payment Method
                            </h2>

                            <p className="mt-1 text-sm text-[#77718B]">
                                Secure payment powered by Stripe.
                            </p>

                            <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#8F51EA] bg-[#FDF5F3] p-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                    <AnimatedIcon>
                                        <CreditCard size={20} />
                                    </AnimatedIcon>
                                </div>

                                <div className="flex-1">
                                    <p className="text-sm font-bold text-[#401047]">
                                        Stripe
                                    </p>
                                    <p className="text-xs text-[#77718B]">
                                        Secure online card payment
                                    </p>
                                </div>

                                <AnimatedIcon>
                                    <ShieldCheck
                                        size={21}
                                        className="text-[#59349A]"
                                    />
                                </AnimatedIcon>
                            </div>

                            <p className="mt-4 text-xs leading-5 text-[#A18BA5]">
                                You&apos;ll be redirected to Stripe&apos;s secure
                                checkout page to complete your payment.
                            </p>
                        </motion.section>
                    </div>

                    {/* Right side - Order summary */}
                    <motion.aside
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-fit rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm lg:sticky lg:top-8"
                    >
                        <h2 className="text-lg font-bold text-[#401047]">
                            Order Summary
                        </h2>

                        <div className="mt-6 space-y-4">
                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-[#77718B]">
                                    Product Price
                                </span>
                                <span className="font-semibold text-[#401047]">
                                    ${product.price.toFixed(2)}
                                </span>
                            </div>

                            {product.discountPrice !== undefined &&
                                product.discountPrice > 0 &&
                                product.discountPrice < product.price && (
                                    <div className="flex justify-between gap-4 text-sm">
                                        <span className="text-[#77718B]">
                                            Discount
                                        </span>
                                        <span className="font-semibold text-[#59349A]">
                                            -${(
                                                product.price -
                                                product.discountPrice
                                            ).toFixed(2)}
                                        </span>
                                    </div>
                                )}

                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-[#77718B]">
                                    Platform Fee
                                </span>
                                <span className="font-semibold text-[#401047]">
                                    $0.00
                                </span>
                            </div>

                            <div className="border-t border-dashed border-[#E8CFF0] pt-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-[#401047]">
                                        Total
                                    </span>
                                    <span className="text-2xl font-extrabold text-[#401047]">
                                        ${displayPrice.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 rounded-xl bg-[#FDF5F3] p-4">
                            <div className="flex items-start gap-3">
                                <AnimatedIcon>
                                    <ShieldCheck
                                        size={19}
                                        className="mt-0.5 shrink-0 text-[#59349A]"
                                    />
                                </AnimatedIcon>
                                <p className="text-xs leading-5 text-[#77718B]">
                                    Your digital product will become available
                                    in your buyer dashboard after successful
                                    payment verification.
                                </p>
                            </div>
                        </div>

                        {/* Pay Now */}
                        <button
                            type="button"
                            onClick={handlePayment}
                            disabled={processing}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? (
                                <>
                                    <Loader2
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Redirecting to Stripe...
                                </>
                            ) : (
                                <>
                                    <AnimatedIcon>
                                        <LockKeyhole size={17} />
                                    </AnimatedIcon>
                                    Pay ${displayPrice.toFixed(2)} Now
                                </>
                            )}
                        </button>

                        <p className="mt-3 text-center text-[11px] leading-5 text-[#A18BA5]">
                            Secure checkout powered by Stripe.
                        </p>

                        <Link
                            href="/products"
                            className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-[#59349A] transition hover:text-[#401047]"
                        >
                            <AnimatedIcon>
                                <ArrowLeft size={14} />
                            </AnimatedIcon>
                            Continue Shopping
                        </Link>
                    </motion.aside>
                </div>
            </div>
        </main>
    );
}
