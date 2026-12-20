"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    CircleDollarSign,
    Clock,
    Loader2,
    Package,
    RefreshCw,
    Search,
    ShoppingBag,
    TrendingUp,
    Wallet,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface OrderItem {
    productId: string;
    name: string;
    thumbnail: string;
    category: string;
    price: number;
    quantity: number;
    fileType: string;
    fileSize: string;
}

interface SellerOrder {
    _id: string;
    buyerName: string;
    buyerEmail: string;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
    items: OrderItem[];
    sellerGross: number;
    sellerEarnings: number;
    totalItems: number;
}

interface EarningsSummary {
    totalOrders: number;
    totalSales: number;
    grossEarnings: number;
    totalEarnings: number;
}

interface Pagination {
    currentPage: number;
    totalPages: number;
    totalOrders: number;
    pageSize: number;
}

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount || 0);

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

export default function SellerEarningsPage() {
    const [orders, setOrders] = useState<SellerOrder[]>([]);
    const [summary, setSummary] = useState<EarningsSummary>({
        totalOrders: 0,
        totalSales: 0,
        grossEarnings: 0,
        totalEarnings: 0,
    });

    const [pagination, setPagination] = useState<Pagination>({
        currentPage: 1,
        totalPages: 1,
        totalOrders: 0,
        pageSize: 10,
    });

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");

    const fetchEarnings = useCallback(async (page = 1, refresh = false) => {
        try {
            if (refresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await fetch(
                `${API_URL}/api/sellers/my-orders?page=${page}&limit=10`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch earnings.");
            }

            setOrders(result.data || []);

            setSummary(result.summary || {
                totalOrders: 0,
                totalSales: 0,
                grossEarnings: 0,
                totalEarnings: 0,
            });

            setPagination(result.pagination || {
                currentPage: 1,
                totalPages: 1,
                totalOrders: 0,
                pageSize: 10,
            });
        } catch (error) {
            console.error("Seller earnings error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Unable to load earnings."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchEarnings(1);
    }, [fetchEarnings]);

    const commission = summary.grossEarnings - summary.totalEarnings;

    const filteredOrders = orders.filter((order) => {
        const keyword = search.toLowerCase();

        return (
            order._id.toLowerCase().includes(keyword) ||
            order.buyerName?.toLowerCase().includes(keyword) ||
            order.buyerEmail?.toLowerCase().includes(keyword) ||
            order.items.some((item) =>
                item.name.toLowerCase().includes(keyword)
            )
        );
    });

    const statCards = [
        {
            label: "Total Earnings",
            value: formatCurrency(summary.totalEarnings),
            description: "Your net earnings",
            icon: Wallet,
        },
        {
            label: "Gross Sales",
            value: formatCurrency(summary.grossEarnings),
            description: "Before commission",
            icon: CircleDollarSign,
        },
        {
            label: "Platform Commission",
            value: formatCurrency(commission),
            description: "10% of gross sales",
            icon: TrendingUp,
        },
        {
            label: "Total Sales",
            value: summary.totalSales,
            description: "Products sold",
            icon: ShoppingBag,
        },
    ];

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/dashboard/seller"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#77718B] transition hover:text-[#59349A]"
                        >
                            <ArrowLeft size={16} />
                            Back to Dashboard
                        </Link>

                        <h1 className="text-3xl font-bold text-[#401047] sm:text-4xl">
                            Earnings Overview
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Track your sales, platform commission, and net earnings.
                        </p>
                    </div>

                    <button
                        onClick={() => fetchEarnings(pagination.currentPage, true)}
                        disabled={loading || refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F7EDFA] disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Main Earnings Card */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative mb-8 overflow-hidden rounded-3xl bg-[#59349A] p-7 text-white shadow-lg sm:p-10"
                >
                    <div className="relative z-10">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl bg-white/15 p-3">
                                <Wallet size={25} />
                            </div>
                            <p className="text-sm font-medium text-white/80">
                                Your Total Net Earnings
                            </p>
                        </div>

                        <h2 className="text-4xl font-bold sm:text-5xl">
                            {formatCurrency(summary.totalEarnings)}
                        </h2>

                        <p className="mt-4 max-w-lg text-sm leading-6 text-white/75">
                            Your earnings represent 90% of the gross sales generated by your digital products, after the platform's 10% commission.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <div className="rounded-xl bg-white/10 px-4 py-3">
                                <p className="text-xs text-white/70">
                                    Paid Orders
                                </p>
                                <p className="mt-1 text-xl font-bold">
                                    {summary.totalOrders}
                                </p>
                            </div>

                            <div className="rounded-xl bg-white/10 px-4 py-3">
                                <p className="text-xs text-white/70">
                                    Products Sold
                                </p>
                                <p className="mt-1 text-xl font-bold">
                                    {summary.totalSales}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
                    <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/5" />
                </motion.div>

                {/* Statistics */}
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card, index) => {
                        const Icon = card.icon;

                        return (
                            <motion.div
                                key={card.label}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                            >
                                <div className="mb-4 inline-flex rounded-xl bg-[#F3EAF8] p-3 text-[#59349A]">
                                    <Icon size={22} />
                                </div>

                                <p className="text-sm font-medium text-[#77718B]">
                                    {card.label}
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#401047]">
                                    {card.value}
                                </h3>

                                <p className="mt-2 text-xs text-[#77718B]">
                                    {card.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Commission Breakdown */}
                <div className="mb-8 rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-[#401047]">
                        Earnings Breakdown
                    </h2>

                    <p className="mt-1 text-sm text-[#77718B]">
                        How your sales revenue is divided.
                    </p>

                    <div className="mt-6 space-y-5">
                        <div>
                            <div className="mb-2 flex justify-between gap-3 text-sm">
                                <span className="font-medium text-[#401047]">
                                    Your earnings (90%)
                                </span>
                                <span className="font-bold text-[#59349A]">
                                    {formatCurrency(summary.totalEarnings)}
                                </span>
                            </div>

                            <div className="h-3 overflow-hidden rounded-full bg-[#F0E8F2]">
                                <div
                                    className="h-full rounded-full bg-[#59349A] transition-all duration-700"
                                    style={{
                                        width: `${summary.grossEarnings > 0 ? (summary.totalEarnings / summary.grossEarnings) * 100 : 0}%`,
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="mb-2 flex justify-between gap-3 text-sm">
                                <span className="font-medium text-[#401047]">
                                    Platform commission (10%)
                                </span>
                                <span className="font-bold text-[#77718B]">
                                    {formatCurrency(commission)}
                                </span>
                            </div>

                            <div className="h-3 overflow-hidden rounded-full bg-[#F0E8F2]">
                                <div
                                    className="h-full rounded-full bg-[#BE3984] transition-all duration-700"
                                    style={{
                                        width: `${summary.grossEarnings > 0 ? (commission / summary.grossEarnings) * 100 : 0}%`,
                                    }}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 border-t border-[#E8DDF0] pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
                            <span className="font-semibold text-[#401047]">
                                Total Gross Sales
                            </span>
                            <span className="text-xl font-bold text-[#401047]">
                                {formatCurrency(summary.grossEarnings)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Earnings History */}
                <div className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-[#E8DDF0] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-[#401047]">
                                Earnings History
                            </h2>
                            <p className="mt-1 text-sm text-[#77718B]">
                                Your earnings from paid customer orders.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9990A5]"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search orders or buyers..."
                                className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDFBFE] py-3 pl-10 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A49AAD] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/10"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2
                                size={35}
                                className="animate-spin text-[#59349A]"
                            />
                            <p className="mt-4 text-sm text-[#77718B]">
                                Loading earnings...
                            </p>
                        </div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
                            <div className="mb-5 rounded-2xl bg-[#F3EAF8] p-5 text-[#59349A]">
                                <Package size={35} />
                            </div>

                            <h3 className="text-xl font-bold text-[#401047]">
                                {search ? "No matching transactions" : "No earnings yet"}
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-[#77718B]">
                                {search
                                    ? "Try another search term."
                                    : "Your paid product sales will appear here when customers purchase your products."}
                            </p>

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="mt-5 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#48277E]"
                                >
                                    Clear Search
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-[#F0E8F2]">
                                {filteredOrders.map((order, index) => (
                                    <motion.div
                                        key={order._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.04 }}
                                        className="flex flex-col gap-4 p-5 transition hover:bg-[#FDFBFE] sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="flex min-w-0 items-start gap-3">
                                            <div className="rounded-xl bg-[#F3EAF8] p-3 text-[#59349A]">
                                                <ShoppingBag size={21} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="font-bold text-[#401047]">
                                                    Order #{order._id.slice(-8).toUpperCase()}
                                                </p>

                                                <p className="mt-1 text-sm text-[#77718B]">
                                                    {order.buyerName || "Customer"}
                                                </p>

                                                <p className="mt-1 break-all text-xs text-[#9990A5]">
                                                    {order.buyerEmail}
                                                </p>

                                                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#77718B]">
                                                    <span className="inline-flex items-center gap-1">
                                                        <Clock size={13} />
                                                        {formatDate(order.createdAt)}
                                                    </span>

                                                    <span>
                                                        {order.totalItems} unit(s)
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-5 border-t border-[#F0E8F2] pt-4 sm:border-0 sm:pt-0 sm:text-right">
                                            <div>
                                                <p className="text-xs text-[#77718B]">
                                                    Gross Sales
                                                </p>
                                                <p className="mt-1 font-semibold text-[#401047]">
                                                    {formatCurrency(order.sellerGross)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-[#77718B]">
                                                    Net Earnings
                                                </p>
                                                <p className="mt-1 text-lg font-bold text-[#59349A]">
                                                    {formatCurrency(order.sellerEarnings)}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E8DDF0] px-5 py-5 sm:flex-row">
                                    <p className="text-sm text-[#77718B]">
                                        Page {pagination.currentPage} of {pagination.totalPages}
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => fetchEarnings(pagination.currentPage - 1)}
                                            disabled={pagination.currentPage <= 1}
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAF8] disabled:opacity-40"
                                        >
                                            <ArrowLeft size={15} />
                                            Previous
                                        </button>

                                        <button
                                            onClick={() => fetchEarnings(pagination.currentPage + 1)}
                                            disabled={pagination.currentPage >= pagination.totalPages}
                                            className="inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#48277E] disabled:opacity-40"
                                        >
                                            Next
                                            <ArrowRight size={15} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Information */}
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E8CFF0] bg-white p-4">
                    <TrendingUp
                        size={19}
                        className="mt-0.5 shrink-0 text-[#59349A]"
                    />

                    <p className="text-xs leading-6 text-[#77718B]">
                        <span className="font-semibold text-[#401047]">
                            Earnings calculation:
                        </span>{" "}
                        The platform retains 10% commission from gross sales, and you receive the remaining 90%. Only successfully paid orders are included. This page displays calculated earnings, not confirmed bank payouts.
                    </p>
                </div>
            </div>
        </div>
    );
}