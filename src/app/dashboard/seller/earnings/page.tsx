"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    CircleDollarSign,
    Clock,
    Package,
    PieChart,
    RefreshCw,
    Search,
    ShoppingBag,
    TrendingUp,
    Wallet,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    DashboardShell,
    DashboardHeader,
    StatCard,
    SectionCard,
    LoadingBlock,
    EmptyState,
    Pagination as PaginationBar,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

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
                `/api/backend/sellers/my-orders?page=${page}&limit=10`,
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

    useEffect(
        () => defer(() => fetchEarnings(1)),
        [fetchEarnings]
    );

    const commission = summary.grossEarnings - summary.totalEarnings;

    const filteredOrders = orders.filter((order) => {
        const keyword = search.toLowerCase();

        // This runs on every render, before the loading branch. One order
        // missing `_id`, `items` or an item `name` would otherwise throw
        // here and blank the entire earnings page.
        return Boolean(
            (order._id || "").toLowerCase().includes(keyword) ||
                order.buyerName?.toLowerCase().includes(keyword) ||
                order.buyerEmail?.toLowerCase().includes(keyword) ||
                order.items?.some((item) =>
                    item.name?.toLowerCase().includes(keyword)
                )
        );
    });

    const statCards = [
        {
            label: "Total Earnings",
            value: formatCurrency(summary.totalEarnings),
            description: "Your net earnings",
            icon: Wallet,
            color: "#59349A",
        },
        {
            label: "Gross Sales",
            value: formatCurrency(summary.grossEarnings),
            description: "Before commission",
            icon: CircleDollarSign,
            color: "#27866A",
        },
        {
            label: "Platform Commission",
            value: formatCurrency(commission),
            description: "10% of gross sales",
            icon: TrendingUp,
            color: "#B88632",
        },
        {
            label: "Total Sales",
            value: summary.totalSales,
            description: "Products sold",
            icon: ShoppingBag,
            color: "#287A9E",
        },
    ];

    return (
        <DashboardShell>
            <DashboardHeader
                eyebrow="Earnings"
                title="Earnings Overview"
                description="Track your sales, platform commission, and net earnings."
                icon={Wallet}
                backHref="/dashboard/seller"
                backLabel="Back to Dashboard"
                actions={
                    <button
                        type="button"
                        onClick={() => fetchEarnings(pagination.currentPage, true)}
                        disabled={loading || refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                }
            />

            {/* Main Earnings Card */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-3xl bg-[#59349A] p-7 text-white shadow-lg sm:p-10"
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
                        Your earnings represent 90% of the gross sales generated by your digital products, after the platform&apos;s 10% commission.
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

                <span
                    className="pointer-events-none absolute -left-2.5 -top-2.5 z-10 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                    aria-hidden="true"
                />
                <span
                    className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-10 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                    aria-hidden="true"
                />
                <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
                <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/5" />
            </motion.div>

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((card, index) => (
                    <StatCard
                        key={card.label}
                        title={card.label}
                        value={card.value}
                        icon={card.icon}
                        color={card.color}
                        description={card.description}
                        index={index}
                    />
                ))}
            </div>

            {/* Commission Breakdown */}
            <SectionCard
                title="Earnings Breakdown"
                description="How your sales revenue is divided."
                icon={PieChart}
                delay={0.15}
            >
                <div className="space-y-5">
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
            </SectionCard>

            {/* Earnings History */}
            <SectionCard
                title="Earnings History"
                description="Your earnings from paid customer orders."
                icon={ShoppingBag}
                delay={0.2}
                action={
                    <div className="relative w-64 max-w-full">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9990A5]"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search orders or buyers..."
                            className="w-full rounded-xl border border-[#E8CFF0] bg-white py-3 pl-10 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                        />
                    </div>
                }
            >
                {loading ? (
                    <LoadingBlock label="Loading earnings..." />
                ) : filteredOrders.length === 0 ? (
                    <EmptyState
                        icon={Package}
                        title={search ? "No matching transactions" : "No earnings yet"}
                        description={
                            search
                                ? "Try another search term."
                                : "Your paid product sales will appear here when customers purchase your products."
                        }
                        action={
                            search ? (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                                >
                                    Clear Search
                                </button>
                            ) : undefined
                        }
                    />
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
                                        <div className="rounded-xl bg-[#F3EAFB] p-3 text-[#59349A]">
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
                            <PaginationBar
                                page={pagination.currentPage}
                                totalPages={pagination.totalPages}
                                onPageChange={(nextPage) => fetchEarnings(nextPage)}
                                className="mt-4 border-t border-[#E8DDF0] pt-5"
                            />
                        )}
                    </>
                )}
            </SectionCard>

            {/* Information */}
            <div className="flex items-start gap-3 rounded-3xl border border-[#E8CFF0] bg-white p-4">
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
        </DashboardShell>
    );
}
