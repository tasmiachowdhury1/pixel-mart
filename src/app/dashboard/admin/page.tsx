"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Users,
    UserRound,
    Store,
    Package,
    ShoppingBag,
    Clock,
    ArrowUpRight,
    ShieldCheck,
    CreditCard,
    Sparkles,
    TrendingUp,
    PieChart,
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
    PieChartCard,
} from "@/components/dashboard/Charts";

interface Overview {
    totalUsers: number;
    totalBuyers: number;
    totalSellers: number;
    pendingApplications: number;
    totalProducts: number;
    totalOrders: number;
    paidOrders: number;
}

interface ChartData {
    monthlySales: { month: string; orders: number; revenue: number }[];
    monthlyUsers: { month: string; count: number }[];
    categoryDistribution: { category: string; count: number }[];
}

const emptyCharts: ChartData = {
    monthlySales: [],
    monthlyUsers: [],
    categoryDistribution: [],
};

/** "2026-05" → "May 26" */
function formatMonth(month: string) {
    const parsed = new Date(`${month}-01T00:00:00`);

    if (Number.isNaN(parsed.getTime())) return month;

    return parsed.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
    });
}

const initialOverview: Overview = {
    totalUsers: 0,
    totalBuyers: 0,
    totalSellers: 0,
    pendingApplications: 0,
    totalProducts: 0,
    totalOrders: 0,
    paidOrders: 0,
};

interface Stat {
    title: string;
    key: keyof Overview;
    icon: typeof Users;
    color: string;
    description: string;
}

const stats: Stat[] = [
    {
        title: "Total Users",
        key: "totalUsers",
        icon: Users,
        color: "#59349A",
        description: "Registered accounts",
    },
    {
        title: "Total Buyers",
        key: "totalBuyers",
        icon: UserRound,
        color: "#287A9E",
        description: "Buyer accounts",
    },
    {
        title: "Total Sellers",
        key: "totalSellers",
        icon: Store,
        color: "#27866A",
        description: "Approved sellers",
    },
    {
        title: "Pending Applications",
        key: "pendingApplications",
        icon: Clock,
        color: "#B88632",
        description: "Awaiting review",
    },
    {
        title: "Total Products",
        key: "totalProducts",
        icon: Package,
        color: "#8155B5",
        description: "Marketplace products",
    },
    {
        title: "Total Orders",
        key: "totalOrders",
        icon: ShoppingBag,
        color: "#BE3984",
        description: "All orders",
    },
];

const quickActions = [
    {
        href: "/dashboard/admin/sellers",
        title: "Seller Applications",
        description: "Review pending applications",
        icon: Store,
        bg: "bg-[#F3EAFB]",
        fg: "text-[#59349A]",
    },
    {
        href: "/dashboard/admin/users",
        title: "User Management",
        description: "View marketplace users",
        icon: Users,
        bg: "bg-[#E8F4F9]",
        fg: "text-[#287A9E]",
    },
    {
        href: "/dashboard/admin/products",
        title: "Product Management",
        description: "Review and moderate products",
        icon: Package,
        bg: "bg-[#F5F0FA]",
        fg: "text-[#8155B5]",
    },
    {
        href: "/dashboard/admin/orders",
        title: "Order Management",
        description: "Track every marketplace order",
        icon: ShoppingBag,
        bg: "bg-[#FDF0F7]",
        fg: "text-[#BE3984]",
    },
    {
        href: "/dashboard/admin/payments",
        title: "Payment Ledger",
        description: "Audit Stripe transactions",
        icon: CreditCard,
        bg: "bg-[#FBEBD9]",
        fg: "text-[#C58A32]",
    },
    {
        href: "/dashboard/admin/reviews",
        title: "Review Moderation",
        description: "Moderate customer reviews",
        icon: Sparkles,
        bg: "bg-[#E8F5EE]",
        fg: "text-[#27866A]",
    },
];

export default function AdminDashboard() {
    const [overview, setOverview] = useState<Overview>(initialOverview);
    const [charts, setCharts] = useState<ChartData>(emptyCharts);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const fetchOverview = async () => {
            try {

                const [overviewResponse, chartsResponse] = await Promise.all([
                    fetch(`/api/backend/admin/overview`, {
                        credentials: "include",
                        cache: "no-store",
                    }),
                    fetch(`/api/backend/admin/stats/charts`, {
                        credentials: "include",
                        cache: "no-store",
                    }),
                ]);

                const overviewResult = await overviewResponse.json();

                if (!overviewResponse.ok || !overviewResult.success) {
                    throw new Error(
                        overviewResult.message ||
                        "Failed to load dashboard statistics."
                    );
                }

                // `data` is spread, never assigned: a `success: true`
                // response without `data` must not replace the state with
                // `undefined`, because lines below dereference it on every
                // render — including this one.
                setOverview({ ...initialOverview, ...overviewResult.data });

                // Charts are supplementary — a failure here should not
                // blank the whole dashboard.
                try {
                    const chartsResult = await chartsResponse.json();

                    // `|| []` only rejects nullish values, so a truthy
                    // non-array (an object) would reach `.map()` and throw
                    // during render. Array.isArray is the actual contract.
                    if (chartsResponse.ok && chartsResult.success) {
                        setCharts({
                            monthlySales: Array.isArray(
                                chartsResult.monthlySales
                            )
                                ? chartsResult.monthlySales
                                : [],
                            monthlyUsers: Array.isArray(
                                chartsResult.monthlyUsers
                            )
                                ? chartsResult.monthlyUsers
                                : [],
                            categoryDistribution: Array.isArray(
                                chartsResult.categoryDistribution
                            )
                                ? chartsResult.categoryDistribution
                                : [],
                        });
                    }
                } catch {
                    // Keep the empty chart state.
                }

                setError("");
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

        fetchOverview();
    }, [reloadKey]);

    const retry = () => {
        setLoading(true);
        setReloadKey((key) => key + 1);
    };

    const totalOrders = Math.max(0, overview.totalOrders);
    const paidOrders = Math.min(Math.max(0, overview.paidOrders), totalOrders);
    const unpaidOrders = totalOrders - paidOrders;
    const paidPercent =
        totalOrders === 0 ? 0 : (paidOrders / totalOrders) * 100;

    return (
        <DashboardShell>
            <DashboardHeader
                eyebrow="PIXELMART ADMINISTRATION"
                title="Admin Dashboard"
                description="Manage your marketplace and monitor its performance at a glance."
                badge={
                    <RoleBadge
                        label="Administrator"
                        sublabel="Full marketplace access"
                        icon={ShieldCheck}
                    />
                }
            />

            {error && <ErrorBanner message={error} onRetry={retry} />}

            {loading ? (
                <>
                    <div
                        className="flex items-center justify-center gap-3 rounded-3xl border border-[#E8CFF0] bg-white/70 py-6 text-sm font-semibold text-[#77718B]"
                        role="status"
                        aria-live="polite"
                    >
                        <Sparkles size={18} className="text-[#D9A94A]" />
                        Loading dashboard statistics…
                    </div>

                    <StatsSkeleton count={6} />
                </>
            ) : (
                <>
                    {/* ------------------------------ Stats ------------------------------ */}
                    <section aria-label="Marketplace statistics">
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D9A94A]" />
                            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#59349A]">
                                Marketplace Overview
                            </h2>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {stats.map((stat, index) => (
                                <StatCard
                                    key={stat.key}
                                    title={stat.title}
                                    value={overview[stat.key]}
                                    icon={stat.icon}
                                    color={stat.color}
                                    description={stat.description}
                                    index={index}
                                />
                            ))}
                        </div>
                    </section>

                    {/* ------------------------------ Charts ------------------------------ */}
                    <section aria-label="Marketplace charts">
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#BE3984]" />
                            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#59349A]">
                                Analytics
                            </h2>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                            <BarChartCard
                                title="Monthly Revenue"
                                description="Order revenue recorded per month."
                                icon={TrendingUp}
                                data={charts.monthlySales.map((entry) => ({
                                    label: formatMonth(entry.month),
                                    revenue: entry.revenue,
                                }))}
                                dataKey="revenue"
                                name="Revenue"
                                color="#59349A"
                                valueFormatter={(value) =>
                                    `$${value.toLocaleString()}`
                                }
                                emptyLabel="No revenue has been recorded yet."
                                delay={0.05}
                            />

                            <LineChartCard
                                title="New Users"
                                description="Account signups per month."
                                icon={Users}
                                data={charts.monthlyUsers.map((entry) => ({
                                    label: formatMonth(entry.month),
                                    users: entry.count,
                                }))}
                                series={[
                                    {
                                        key: "users",
                                        name: "Signups",
                                        color: "#8F51EA",
                                    },
                                ]}
                                emptyLabel="No signups recorded yet."
                                delay={0.15}
                            />

                            <PieChartCard
                                title="Products by Category"
                                description="How the catalog is distributed."
                                icon={PieChart}
                                data={charts.categoryDistribution.map(
                                    (entry) => ({
                                        name: entry.category,
                                        value: entry.count,
                                    })
                                )}
                                emptyLabel="No products to chart yet."
                                delay={0.25}
                            />
                        </div>
                    </section>

                    {/* -------------------- Payments + Quick Actions -------------------- */}
                    <section className="grid gap-6 lg:grid-cols-2">
                        <SectionCard
                            title="Payment Overview"
                            description="Overview of completed and pending orders."
                            icon={CreditCard}
                            delay={0.15}
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-2xl border border-[#E8CFF0] bg-gradient-to-br from-[#F5F0FA] to-white p-5">
                                    <div className="flex items-center gap-2 text-sm text-[#77718B]">
                                        <span className="h-2 w-2 rounded-full bg-[#59349A]" />
                                        Paid Orders
                                    </div>

                                    <p className="mt-2 text-3xl font-extrabold text-[#59349A] [font-variant-numeric:tabular-nums]">
                                        {paidOrders.toLocaleString()}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-[#E8CFF0] bg-gradient-to-br from-[#FDF5F3] to-white p-5">
                                    <div className="flex items-center gap-2 text-sm text-[#77718B]">
                                        <span className="h-2 w-2 rounded-full bg-[#D9A94A]" />
                                        Unpaid Orders
                                    </div>

                                    <p className="mt-2 text-3xl font-extrabold text-[#401047] [font-variant-numeric:tabular-nums]">
                                        {unpaidOrders.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            {/* Paid vs unpaid bar */}
                            <div className="mt-6">
                                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#77718B]">
                                    <span>Payment completion</span>
                                    <span className="text-[#59349A]">
                                        {paidPercent.toFixed(0)}%
                                    </span>
                                </div>

                                <div
                                    className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E7F2]"
                                    role="progressbar"
                                    aria-valuenow={Math.round(paidPercent)}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label="Payment completion"
                                >
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${paidPercent}%` }}
                                        transition={{
                                            duration: 0.9,
                                            delay: 0.35,
                                            ease: "easeOut",
                                        }}
                                        className="h-full rounded-full bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#D9A94A]"
                                    />
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard
                            title="Quick Actions"
                            description="Quickly access important administration tasks."
                            icon={Sparkles}
                            iconClassName="bg-[#FBEBD9] text-[#C58A32]"
                            delay={0.25}
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                {quickActions.map((action) => {
                                    const Icon = action.icon;

                                    return (
                                        <motion.div
                                            key={action.href}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.45 }}
                                            whileHover={{ y: -6 }}
                                        >
                                            <Link
                                                href={action.href}
                                                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E8CFF0] p-4 transition-all duration-300 hover:border-[#8F51EA]/50 hover:bg-[#FDF5F3] hover:shadow-lg hover:shadow-[#59349A]/10"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <motion.span
                                                        whileHover={{
                                                            rotate: 10,
                                                            scale: 1.12,
                                                        }}
                                                        transition={{
                                                            duration: 0.3,
                                                        }}
                                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.bg} ${action.fg}`}
                                                    >
                                                        <Icon size={21} />
                                                    </motion.span>

                                                    <div>
                                                        <p className="font-semibold text-[#401047]">
                                                            {action.title}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-[#77718B]">
                                                            {action.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                <motion.span
                                                    whileHover={{
                                                        x: 4,
                                                        y: -4,
                                                    }}
                                                    transition={{ duration: 0.25 }}
                                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8CFF0] text-[#59349A] transition-all duration-300 group-hover:border-[#8F51EA] group-hover:bg-[#59349A] group-hover:text-white"
                                                >
                                                    <ArrowUpRight size={17} />
                                                </motion.span>
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </SectionCard>
                    </section>
                </>
            )}
        </DashboardShell>
    );
}
