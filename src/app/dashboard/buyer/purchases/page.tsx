"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Package,
    ShoppingBag,
    CalendarDays,
    CreditCard,
    CheckCircle2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import {
    DashboardShell,
    DashboardHeader,
    StatCard,
    ErrorBanner,
    LoadingBlock,
    EmptyState,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

interface OrderItem {
    productId: string;
    name: string;
    thumbnail?: string;
    category?: string;
    price: number;
    fileType?: string;
    fileSize?: string;
    sellerName?: string;
    quantity: number;
}

interface Purchase {
    _id: string;
    items: OrderItem[];
    totalAmount: number;
    currency: string;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
    paidAt?: string;
}

interface OrdersResponse {
    success: boolean;
    count: number;
    data: Purchase[];
    message?: string;
}

export default function MyPurchasesPage() {
    const { data: session, isPending } = authClient.useSession();

    const [purchases, setPurchases] = useState<Purchase[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isPending) return;

        if (!session?.user?.id) {
            defer(() => setLoading(false));
            return;
        }

        const controller = new AbortController();

        const fetchPurchases = async () => {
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
                    `${apiUrl}/api/orders/my-orders`,
                    {
                        credentials: "include",
                        cache: "no-store",
                        signal: controller.signal,
                    }
                );

                const result: OrdersResponse = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load purchases."
                    );
                }

                setPurchases(
                    Array.isArray(result.data) ? result.data : []
                );

            } catch (err) {
                if (
                    err instanceof Error &&
                    err.name === "AbortError"
                ) {
                    return;
                }

                console.error("Purchase fetching error:", err);

                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load your purchases."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        const cancel = defer(() => fetchPurchases());

        return () => {
            cancel();
            controller.abort();
        };
    }, [isPending, session?.user?.id]);

    if (isPending || loading) {
        return (
            <DashboardShell>
                <LoadingBlock label="Loading your purchases..." />
            </DashboardShell>
        );
    }

    if (!session?.user) {
        return (
            <DashboardShell>
                <EmptyState
                    icon={ShoppingBag}
                    title="Please log in first"
                    description="Log in to view your purchased products."
                    action={
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#59349A]"
                        >
                            Go to Login
                        </Link>
                    }
                />
            </DashboardShell>
        );
    }

    return (
        <DashboardShell>
            {/* Heading */}
            <DashboardHeader
                eyebrow="Buyer Dashboard"
                icon={ShoppingBag}
                title="My Purchases"
                description="All your purchased digital products in one place."
                backHref="/dashboard/buyer"
                backLabel="Back to Dashboard"
            />

            {/* Purchase Summary */}
            <section
                aria-label="Purchase summary"
                className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
            >
                <StatCard
                    title="Total Purchases"
                    value={purchases.length}
                    icon={Package}
                    color="#59349A"
                    index={0}
                />
            </section>

            {/* Error */}
            {error && <ErrorBanner message={error} />}

            {/* Empty State */}
            {!error && purchases.length === 0 && (
                <EmptyState
                    icon={ShoppingBag}
                    title="No Purchases Yet"
                    description="You haven't purchased any digital products yet. Explore PixelMart and discover resources created by talented creators."
                    action={
                        <Link
                            href="/products"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#59349A]"
                        >
                            Explore Products
                            <ArrowRight size={18} />
                        </Link>
                    }
                />
            )}

            {/* Purchase List */}
            {!error && purchases.length > 0 && (
                <div className="space-y-6">
                    {purchases.map((purchase, index) => (
                        <motion.section
                            key={purchase._id}
                            initial={{ opacity: 0, y: 35 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.12,
                            }}
                            className="overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white shadow-sm transition hover:shadow-lg"
                        >
                            {/* Order Header */}
                            <div className="flex flex-col justify-between gap-4 border-b border-[#E8CFF0] bg-[#FCF9FD] p-5 sm:flex-row sm:items-center sm:px-7">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A69AAF]">
                                        Order ID
                                    </p>

                                    <p className="mt-1 break-all text-sm font-bold text-[#401047]">
                                        {purchase._id}
                                    </p>
                                </div>

                                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold capitalize text-green-700">
                                    <CheckCircle2 size={15} />
                                    {purchase.paymentStatus}
                                </div>
                            </div>

                            {/* Products */}
                            <div className="space-y-5 p-5 sm:p-7">
                                {purchase.items?.map((item, itemIndex) => (
                                    <div
                                        key={`${item.productId}-${itemIndex}`}
                                        className="flex flex-col gap-5 sm:flex-row sm:items-center"
                                    >
                                        <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#F3EAFB] sm:w-36">
                                            {item.thumbnail ? (
                                                <img
                                                    src={item.thumbnail}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-[#59349A]">
                                                    <Package size={35} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-lg font-bold text-[#401047]">
                                                {item.name}
                                            </h3>

                                            {item.category && (
                                                <p className="mt-1 text-sm text-[#77718B]">
                                                    {item.category}
                                                </p>
                                            )}

                                            {item.sellerName && (
                                                <p className="mt-2 text-xs text-[#A69AAF]">
                                                    Creator: {item.sellerName}
                                                </p>
                                            )}

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {item.fileType && (
                                                    <span className="rounded-lg bg-[#F3EAFB] px-3 py-1 text-xs font-semibold text-[#59349A]">
                                                        {item.fileType}
                                                    </span>
                                                )}

                                                {item.fileSize && (
                                                    <span className="rounded-lg bg-[#FDF5F3] px-3 py-1 text-xs font-semibold text-[#77718B]">
                                                        {item.fileSize}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="shrink-0 sm:text-right">
                                            <p className="text-xs text-[#A69AAF]">
                                                Quantity: {item.quantity}
                                            </p>

                                            <p className="mt-1 text-xl font-extrabold text-[#401047]">
                                                ${Number(item.price).toFixed(2)}
                                            </p>

                                            <Link
                                                href={`/products/${item.productId}`}
                                                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#59349A] hover:underline"
                                            >
                                                View Product
                                                <ArrowRight size={15} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Footer */}
                            <div className="flex flex-col gap-4 border-t border-[#E8CFF0] bg-[#FCF9FD] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-xs text-[#77718B]">
                                        <CalendarDays size={15} />

                                        Purchased on{" "}
                                        {new Date(
                                            purchase.paidAt ||
                                            purchase.createdAt
                                        ).toLocaleDateString()}
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-[#77718B]">
                                        <CreditCard size={15} />
                                        Payment:{" "}
                                        <span className="font-semibold capitalize text-green-700">
                                            {purchase.paymentStatus}
                                        </span>
                                    </div>
                                </div>

                                <div className="sm:text-right">
                                    <p className="text-xs text-[#77718B]">
                                        Order Total
                                    </p>

                                    <p className="mt-1 text-2xl font-extrabold text-[#401047]">
                                        ${Number(
                                            purchase.totalAmount
                                        ).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>
            )}
        </DashboardShell>
    );
}
