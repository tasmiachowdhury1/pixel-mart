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
    RefreshCw,
    TrendingUp,
    CircleDollarSign,
    Eye,
    Sparkles,
} from "lucide-react";
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    StatCard,
    SectionCard,
    StatsSkeleton,
    ErrorBanner,
} from "@/components/dashboard";
import {
    BarChartCard,
    LineChartCard,
} from "@/components/dashboard/Charts";
import { defer } from "@/lib/defer";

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

interface MonthlyStat {
    month: string;
    salesCount: number;
    grossEarnings: number;
    netEarnings: number;
}

/** "2026-05" → "May 26" */
function formatMonth(month: string) {
    const parsed = new Date(`${month}-01T00:00:00`);

    if (Number.isNaN(parsed.getTime())) return month;

    return parsed.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
    });
}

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

const quickActions = [
    {
        href: "/dashboard/seller/products",
        title: "My Products",
        description: "View, edit, and manage your digital products.",
        label: "Manage Products",
        icon: Package,
        bg: "bg-[#59349A]/10",
        fg: "text-[#59349A]",
    },
    {
        href: "/dashboard/seller/products/add",
        title: "Add New Product",
        description: "Upload a new digital product to your store.",
        label: "Create Product",
        icon: Plus,
        bg: "bg-[#27866A]/10",
        fg: "text-[#27866A]",
    },
    {
        href: "/dashboard/seller/sales",
        title: "My Sales",
        description: "Keep track of your customer orders and sales.",
        label: "View Orders",
        icon: ShoppingBag,
        bg: "bg-[#287A9E]/10",
        fg: "text-[#287A9E]",
    },
    {
        href: "/dashboard/seller/earnings",
        title: "Earnings",
        description: "Monitor your income and platform commission.",
        label: "View Earnings",
        icon: CircleDollarSign,
        bg: "bg-[#8155B5]/10",
        fg: "text-[#8155B5]",
    },
    {
        href: "/dashboard/seller/reviews",
        title: "Customer Reviews",
        description: "See what customers think about your products.",
        label: "View Reviews",
        icon: Star,
        bg: "bg-[#D9A94A]/15",
        fg: "text-[#B88632]",
    },
    {
        href: "/dashboard/seller/profile",
        title: "Store Profile",
        description: "Manage your public seller profile.",
        label: "View Profile",
        icon: Eye,
        bg: "bg-[#BE3984]/10",
        fg: "text-[#BE3984]",
    },
];

export default function SellerDashboard() {
    const [overview, setOverview] = useState<SellerOverview>(initialOverview);
    const [monthly, setMonthly] = useState<MonthlyStat[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOverview = async () => {
        try {
            setLoading(true);
            setError("");

            const [response, statsResponse] = await Promise.all([
                fetch(`/api/backend/sellers/overview`, {
                    credentials: "include",
                    cache: "no-store",
                }),
                fetch(`/api/backend/sellers/monthly-stats`, {
                    credentials: "include",
                    cache: "no-store",
                }),
            ]);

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

            // The monthly chart is supplementary — a failure here should
            // not blank the whole dashboard.
            try {
                const statsResult = await statsResponse.json();

                if (statsResponse.ok && statsResult.success) {
                    setMonthly(statsResult.data || []);
                }
            } catch {
                // Keep the empty chart state.
            }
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

    useEffect(
        () => defer(() => fetchOverview()),
        []
    );

    return (
        <DashboardShell>
            <DashboardHeader
                eyebrow="Seller Workspace"
                title="Seller Dashboard"
                description="Manage your digital products and track your store's performance."
                icon={Store}
                badge={
                    <RoleBadge
                        label="Seller Account"
                        sublabel="Verified seller"
                        icon={Store}
                    />
                }
                actions={
                    <button
                        type="button"
                        onClick={fetchOverview}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                }
            />

            {/* Welcome Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#401047] via-[#4C1A63] to-[#59349A] p-7 text-white shadow-[0_25px_60px_-35px_rgba(64,16,71,0.7)] md:p-9"
            >
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#59349A]/60 blur-[65px]" />

                <span
                    className="pointer-events-none absolute -left-2.5 -top-2.5 z-10 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                    aria-hidden="true"
                />
                <span
                    className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-10 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                    aria-hidden="true"
                />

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
            {error && <ErrorBanner message={error} onRetry={fetchOverview} />}

            {/* Statistics */}
            <section aria-label="Store statistics">
                <div className="mb-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9A94A]" />
                    <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#59349A]">
                        Store Overview
                    </h2>
                </div>

                <p className="mb-4 text-sm text-[#77718B]">
                    Your store&apos;s performance at a glance.
                </p>

                {loading ? (
                    <StatsSkeleton count={6} />
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {statCards.map((stat, index) => {
                            const value = overview[
                                stat.key as keyof SellerOverview
                            ];

                            return (
                                <StatCard
                                    key={stat.key}
                                    title={stat.title}
                                    value={
                                        stat.currency
                                            ? `$${Number(value).toFixed(2)}`
                                            : stat.rating
                                                ? Number(value).toFixed(1)
                                                : Number(value)
                                    }
                                    icon={stat.icon}
                                    color={stat.color}
                                    description={stat.description}
                                    index={index}
                                    footer={
                                        stat.rating ? (
                                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B88632]">
                                                <Star
                                                    size={13}
                                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                                />
                                                Out of 5.0
                                            </span>
                                        ) : undefined
                                    }
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Performance Charts */}
            {!loading && (
            <section aria-label="Store performance charts">
                <div className="mb-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#BE3984]" />
                    <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#59349A]">
                        Performance
                    </h2>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <LineChartCard
                        title="Earnings Trend"
                        description="Net earnings recorded over the last 12 months."
                        icon={CircleDollarSign}
                        data={monthly.map((entry) => ({
                            label: formatMonth(entry.month),
                            net: entry.netEarnings,
                            gross: entry.grossEarnings,
                        }))}
                        series={[
                            {
                                key: "gross",
                                name: "Gross",
                                color: "#8F51EA",
                            },
                            {
                                key: "net",
                                name: "Net",
                                color: "#27866A",
                            },
                        ]}
                        valueFormatter={(value) =>
                            `$${(Number(value) || 0).toFixed(2)}`
                        }
                        emptyLabel="No earnings recorded yet — make your first sale!"
                        delay={0.05}
                    />

                    <BarChartCard
                        title="Monthly Sales"
                        description="Number of completed sales per month."
                        icon={TrendingUp}
                        data={monthly.map((entry) => ({
                            label: formatMonth(entry.month),
                            sales: entry.salesCount,
                        }))}
                        dataKey="sales"
                        name="Sales"
                        color="#BE3984"
                        emptyLabel="No sales recorded yet — your chart will appear here."
                        delay={0.15}
                    />
                </div>
            </section>
            )}

            {/* Quick Actions */}
            <SectionCard
                title="Quick Actions"
                description="Everything you need to manage your store."
                icon={Sparkles}
                iconClassName="bg-[#FBEBD9] text-[#C58A32]"
                delay={0.15}
            >
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {quickActions.map((action) => {
                        const Icon = action.icon;

                        return (
                            <motion.div
                                key={action.href}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                whileHover={{ y: -8 }}
                            >
                                <Link
                                    href={action.href}
                                    className="group block rounded-2xl border border-[#E8CFF0] bg-white p-6 transition hover:border-[#59349A] hover:shadow-md"
                                >
                                    <motion.div
                                        whileHover={{ rotate: 10, scale: 1.12 }}
                                        transition={{ duration: 0.3 }}
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${action.bg} ${action.fg}`}
                                    >
                                        <Icon size={23} />
                                    </motion.div>

                                    <h3 className="mt-5 font-bold text-[#401047]">
                                        {action.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                        {action.description}
                                    </p>

                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                        {action.label}
                                        <motion.span
                                            whileHover={{ x: 5, y: -3 }}
                                            transition={{ duration: 0.25 }}
                                            className="flex"
                                        >
                                            <ArrowUpRight size={17} />
                                        </motion.span>
                                    </span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </SectionCard>
        </DashboardShell>
    );
}
