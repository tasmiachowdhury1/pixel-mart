"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Store,
    Package,
    ShoppingBag,
    DollarSign,
    Star,
    Plus,
    ArrowUpRight,
    Loader2,
    RefreshCw,
    TrendingUp,
    CircleDollarSign,
    Eye,
} from "lucide-react";

interface SellerOverview {
    totalProducts: number;
    publishedProducts: number;
    pendingProducts: number;
    totalSales: number;
    totalEarnings: number;
    averageRating: number;
}

const initialOverview: SellerOverview = {
    totalProducts: 0,
    publishedProducts: 0,
    pendingProducts: 0,
    totalSales: 0,
    totalEarnings: 0,
    averageRating: 0,
};

const statCards = [
    {
        title: "Total Products",
        key: "totalProducts",
        icon: Package,
        color: "#59349A",
        description: "Your listed products",
    },
    {
        title: "Published Products",
        key: "publishedProducts",
        icon: Store,
        color: "#27866A",
        description: "Live in marketplace",
    },
    {
        title: "Pending Products",
        key: "pendingProducts",
        icon: ShoppingBag,
        color: "#B88632",
        description: "Awaiting approval",
    },
    {
        title: "Total Sales",
        key: "totalSales",
        icon: TrendingUp,
        color: "#287A9E",
        description: "Completed product sales",
    },
    {
        title: "Total Earnings",
        key: "totalEarnings",
        icon: DollarSign,
        color: "#8155B5",
        description: "Your earnings after commission",
        currency: true,
    },
    {
        title: "Average Rating",
        key: "averageRating",
        icon: Star,
        color: "#BE3984",
        description: "Customer product ratings",
        rating: true,
    },
];

export default function SellerDashboard() {
    const [overview, setOverview] = useState<SellerOverview>(initialOverview);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOverview = async () => {
        try {
            setLoading(true);
            setError("");

            const apiUrl = process.env.NEXT_PUBLIC_API_URL;

            const response = await fetch(
                `${apiUrl}/api/sellers/overview`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load seller dashboard."
                );
            }

            setOverview({
                ...initialOverview,
                ...result.data,
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOverview();
    }, []);

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 md:px-8">
            <div className="mx-auto max-w-7xl space-y-8">

                {/* Header */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#59349A]">
                            Seller Workspace
                        </p>

                        <h1 className="text-3xl font-bold text-[#401047] md:text-4xl">
                            Seller Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Manage your digital products and track your store's performance.
                        </p>
                    </div>

                    <button
                        onClick={fetchOverview}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F5F0FA] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Welcome Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-2xl bg-[#401047] p-7 text-white md:p-9"
                >
                    <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#59349A]/60 blur-[65px]" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                                <Store size={14} />
                                Seller Workspace
                            </div>

                            <h2 className="text-2xl font-bold md:text-3xl">
                                Welcome to Your Store!
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
                                Your creative business starts here. Manage your products,
                                monitor sales, and grow your digital marketplace presence.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/seller/products"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#401047] transition hover:bg-[#F5F0FA]"
                        >
                            Manage Products
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </motion.div>

                {/* Error */}
                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[#401047]">
                            Store Overview
                        </h2>
                        <p className="mt-1 text-sm text-[#77718B]">
                            Your store's performance at a glance.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex min-h-[250px] items-center justify-center">
                            <Loader2
                                size={36}
                                className="animate-spin text-[#59349A]"
                            />
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {statCards.map((stat, index) => {
                                const Icon = stat.icon;
                                const value = overview[
                                    stat.key as keyof SellerOverview
                                ];

                                return (
                                    <motion.div
                                        key={stat.key}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.08 }}
                                        className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div
                                                className="flex h-12 w-12 items-center justify-center rounded-xl"
                                                style={{
                                                    backgroundColor: `${stat.color}15`,
                                                    color: stat.color,
                                                }}
                                            >
                                                <Icon size={23} />
                                            </div>

                                            <ArrowUpRight
                                                size={19}
                                                className="text-[#B8AFC3]"
                                            />
                                        </div>

                                        <p className="mt-5 text-sm font-medium text-[#77718B]">
                                            {stat.title}
                                        </p>

                                        <h3 className="mt-1 text-3xl font-bold text-[#401047]">
                                            {stat.currency
                                                ? `$${Number(value).toFixed(2)}`
                                                : stat.rating
                                                    ? Number(value).toFixed(1)
                                                    : Number(value).toLocaleString()}
                                            {stat.rating && (
                                                <Star
                                                    size={17}
                                                    className="ml-1 inline-block fill-[#D9A94A] text-[#D9A94A]"
                                                />
                                            )}
                                        </h3>

                                        <p className="mt-2 text-xs text-[#9990A3]">
                                            {stat.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Quick Actions */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[#401047]">
                            Quick Actions
                        </h2>
                        <p className="mt-1 text-sm text-[#77718B]">
                            Everything you need to manage your store.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <Link
                            href="/dashboard/seller/products"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#59349A]/10 text-[#59349A]">
                                <Package size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                My Products
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                View, edit, and manage your digital products.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                Manage Products
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>

                        <Link
                            href="/dashboard/seller/products/add"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#27866A]/10 text-[#27866A]">
                                <Plus size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                Add New Product
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                Upload a new digital product to your store.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                Create Product
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>

                        <Link
                            href="/dashboard/seller/orders"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#287A9E]/10 text-[#287A9E]">
                                <ShoppingBag size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                My Sales
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                Keep track of your customer orders and sales.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                View Orders
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>

                        <Link
                            href="/dashboard/seller/earnings"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8155B5]/10 text-[#8155B5]">
                                <CircleDollarSign size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                Earnings
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                Monitor your income and platform commission.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                View Earnings
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>

                        <Link
                            href="/dashboard/seller/reviews"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9A94A]/15 text-[#B88632]">
                                <Star size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                Customer Reviews
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                See what customers think about your products.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                View Reviews
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>

                        <Link
                            href="/dashboard/seller/profile"
                            className="group rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#59349A] hover:shadow-md"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#BE3984]/10 text-[#BE3984]">
                                <Eye size={23} />
                            </div>

                            <h3 className="mt-5 font-bold text-[#401047]">
                                Store Profile
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                Manage your public seller profile.
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                View Profile
                                <ArrowUpRight
                                    size={17}
                                    className="transition group-hover:translate-x-1"
                                />
                            </span>
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}