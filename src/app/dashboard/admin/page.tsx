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

interface Overview {
    totalUsers: number;
    totalBuyers: number;
    totalSellers: number;
    pendingApplications: number;
    totalProducts: number;
    totalOrders: number;
    paidOrders: number;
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
        href: "/dashboard/admin/seller-applications",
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
];

export default function AdminDashboard() {
    const [overview, setOverview] = useState<Overview>(initialOverview);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const fetchOverview = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL;

                const response = await fetch(
                    `${apiUrl}/api/admin/overview`,
                    {
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to load dashboard statistics."
                    );
                }

                setOverview(result.data);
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
