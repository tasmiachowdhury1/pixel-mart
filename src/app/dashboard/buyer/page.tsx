"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    ShoppingBag,
    Star,
    UserRound,
    ArrowRight,
    Package,
    Sparkles,
    Settings,
    CreditCard,
    Download,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface DashboardUser {
    name: string;
    email: string;
    image?: string | null;
}

const BuyerDashboard = () => {
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user as DashboardUser | undefined;

    const [purchaseCount, setPurchaseCount] = useState(0);
    const [reviewCount, setReviewCount] = useState(0);
    const [totalSpent, setTotalSpent] = useState(0);
    const [downloadableProducts, setDownloadableProducts] = useState(0);

    // Fetch purchase statistics
    useEffect(() => {
        if (!session?.user?.id) return;

        const controller = new AbortController();

        const fetchDashboardStats = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL
                    ?.trim()
                    .replace(/\/+$/, "");

                const response = await fetch(
                    `${apiUrl}/api/orders/my-orders`,
                    {
                        credentials: "include",
                        cache: "no-store",
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load purchases."
                    );
                }

                setPurchaseCount(Number(result.count ?? 0));
                setTotalSpent(Number(result.totalSpent ?? 0));
                setDownloadableProducts(
                    Number(result.downloadableProducts ?? 0)
                );

            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name === "AbortError"
                ) {
                    return;
                }

                console.error("Dashboard statistics error:", error);
            }
        };

        fetchDashboardStats();

        return () => controller.abort();
    }, [session?.user?.id]);

    // Fetch total reviews
    useEffect(() => {
        if (!session?.user?.id) return;

        const controller = new AbortController();

        const fetchReviewCount = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL
                    ?.trim()
                    .replace(/\/+$/, "");

                const response = await fetch(
                    `${apiUrl}/api/reviews/my-reviews`,
                    {
                        credentials: "include",
                        cache: "no-store",
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load reviews."
                    );
                }

                setReviewCount(Number(result.count ?? 0));

            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name === "AbortError"
                ) {
                    return;
                }

                console.error("Review count error:", error);
            }
        };

        fetchReviewCount();

        return () => controller.abort();
    }, [session?.user?.id]);

    if (isPending) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3]">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#E8CFF0] border-t-[#59349A]" />
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-5 text-center">
                <UserRound size={48} className="mb-4 text-[#59349A]" />

                <h1 className="text-2xl font-bold text-[#401047]">
                    Please log in first
                </h1>

                <p className="mt-2 text-[#77718B]">
                    You need an account to access your dashboard.
                </p>

                <Link
                    href="/login"
                    className="mt-6 rounded-xl bg-[#401047] px-7 py-3 font-semibold text-white transition hover:bg-[#59349A]"
                >
                    Go to Login
                </Link>
            </main>
        );
    }

    const stats = [
        {
            title: "Total Purchases",
            value: purchaseCount,
            icon: ShoppingBag,
            description: "Paid orders you've completed",
        },
        {
            title: "My Reviews",
            value: reviewCount,
            icon: Star,
            description: "Reviews you've written",
        },
        {
            title: "Total Amount Spent",
            value: new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(totalSpent),
            icon: CreditCard,
            description: "Total paid purchases",
        },
        {
            title: "Downloadable Products",
            value: downloadableProducts,
            icon: Download,
            description: "Unique products you've purchased",
        },
    ];

    return (
        <main className="min-h-screen bg-[#FDF5F3] px-5 py-12 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-9"
                >
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                        <LayoutDashboard size={18} />
                        Buyer Dashboard
                    </div>

                    <h1 className="text-3xl font-extrabold text-[#401047] sm:text-4xl">
                        Welcome back, {user.name}!
                    </h1>

                    <p className="mt-3 text-[#77718B]">
                        Manage your purchases, reviews, and account from here.
                    </p>
                </motion.div>

                {/* Profile Welcome Card */}
                <motion.section
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-[#401047] to-[#59349A] p-7 text-white shadow-xl sm:p-10"
                >
                    <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full border border-white/10" />

                    <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/30 bg-white/15">
                            {user.image ? (
                                <img
                                    src={user.image}
                                    alt={user.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <UserRound size={38} />
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="mb-2 flex items-center gap-2 text-sm text-white/75">
                                <Sparkles size={16} className="text-[#D9A94A]" />
                                Your PixelMart Account
                            </div>

                            <h2 className="text-2xl font-bold">
                                {user.name}
                            </h2>

                            <p className="mt-1 text-sm text-white/75">
                                {user.email}
                            </p>

                            <span className="mt-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold capitalize">
                                Buyer Account
                            </span>
                        </div>

                        <Link
                            href="/dashboard/buyer/profile"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#401047] transition hover:-translate-y-1 hover:bg-[#F3EAFB]"
                        >
                            <Settings size={17} />
                            Edit Profile
                        </Link>
                    </div>
                </motion.section>

                {/* Statistics */}
                <section className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 35 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: index * 0.15,
                                    duration: 0.6,
                                }}
                                whileHover={{ y: -6 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-[#77718B]">
                                            {stat.title}
                                        </p>

                                        <h3 className="mt-3 break-words text-3xl font-extrabold text-[#401047]">
                                            {stat.value}
                                        </h3>

                                        <p className="mt-2 text-xs text-[#A69AAF]">
                                            {stat.description}
                                        </p>
                                    </div>

                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]">
                                        <Icon size={27} />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </section>

                {/* Quick Actions */}
                <section className="mb-10">
                    <h2 className="mb-5 text-2xl font-bold text-[#401047]">
                        Quick Actions
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">
                        <Link
                            href="/products"
                            className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]">
                                    <ShoppingBag size={26} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#401047]">
                                        Explore Products
                                    </h3>

                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Discover digital products.
                                    </p>
                                </div>
                            </div>

                            <ArrowRight
                                size={21}
                                className="text-[#59349A] transition-transform group-hover:translate-x-2"
                            />
                        </Link>

                        <Link
                            href="/dashboard/buyer/purchases"
                            className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDF5F3] text-[#59349A]">
                                    <Package size={26} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#401047]">
                                        My Purchases
                                    </h3>

                                    <p className="mt-1 text-sm text-[#77718B]">
                                        View your purchased products.
                                    </p>
                                </div>
                            </div>

                            <ArrowRight
                                size={21}
                                className="text-[#59349A] transition-transform group-hover:translate-x-2"
                            />
                        </Link>

                        {/* My Reviews */}
                        <Link
                            href="/dashboard/buyer/reviews"
                            className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]">
                                    <Star size={26} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#401047]">
                                        My Reviews
                                    </h3>

                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Manage your reviews.
                                    </p>
                                </div>
                            </div>

                            <ArrowRight
                                size={21}
                                className="text-[#59349A] transition-transform group-hover:translate-x-2"
                            />
                        </Link>
                    </div>
                </section>

                {/* Getting Started */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-[#E8CFF0] bg-white p-7 sm:p-9"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                <Sparkles size={17} />
                                Your Creative Journey
                            </div>

                            <h2 className="text-2xl font-extrabold text-[#401047]">
                                Ready to discover something new?
                            </h2>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77718B]">
                                Explore useful templates, graphics, UI kits,
                                and other digital resources from talented creators.
                            </p>
                        </div>

                        <Link
                            href="/products"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#59349A]"
                        >
                            Explore Now
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </motion.section>
            </div>
        </main>
    );
};

export default BuyerDashboard;