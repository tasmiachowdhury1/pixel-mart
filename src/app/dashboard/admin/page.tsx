"use client";

import { useEffect, useRef, useState } from "react";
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
    Loader2,
    ShieldCheck,
    CreditCard,
    RefreshCw,
    Sparkles,
} from "lucide-react";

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

/* --------------------------------- Helpers -------------------------------- */

/** Animates a number from 0 to `target` (respects reduced-motion preferences). */
function useCountUp(target: number, duration = 1100) {
    const [value, setValue] = useState(0);
    const frameRef = useRef(0);

    useEffect(() => {
        const reduceMotion =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) {
            // Deferred so the effect body itself stays free of setState calls
            const id = requestAnimationFrame(() => setValue(target));
            return () => cancelAnimationFrame(id);
        }

        const start = performance.now();

        const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);

            setValue(Math.round(target * eased));

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(tick);
            }
        };

        frameRef.current = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frameRef.current);
    }, [target, duration]);

    return value;
}

/* -------------------------------- Stat Card ------------------------------- */

function StatCard({
    stat,
    value,
    index,
}: {
    stat: Stat;
    value: number;
    index: number;
}) {
    const Icon = stat.icon;
    const displayValue = useCountUp(value);

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.55, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            className="group relative isolate overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#8F51EA]/40 hover:shadow-xl hover:shadow-[#59349A]/10"
        >
            {/* Soft colour wash */}
            <div
                className="pointer-events-none absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                style={{ backgroundColor: `${stat.color}30` }}
                aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-3">
                <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-inset ring-white/70"
                    style={{
                        backgroundColor: `${stat.color}15`,
                        color: stat.color,
                    }}
                >
                    <Icon size={23} />
                </div>

                <ArrowUpRight
                    size={20}
                    className="text-[#C4B3C8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{ color: stat.color, opacity: 0.45 }}
                />
            </div>

            <p className="mt-5 text-sm font-medium text-[#77718B]">
                {stat.title}
            </p>

            <h2
                className="mt-1 text-3xl font-extrabold tracking-tight text-[#401047] [font-variant-numeric:tabular-nums]"
                style={{ textShadow: `0 18px 30px ${stat.color}18` }}
            >
                {displayValue.toLocaleString()}
            </h2>

            <p className="mt-2 text-xs text-[#9990A3]">{stat.description}</p>

            {/* Accent bar */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                    delay: 0.2 + index * 0.07,
                    duration: 0.6,
                    ease: "easeOut",
                }}
                className="mt-5 h-1 w-full origin-left rounded-full"
                style={{
                    background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                }}
            />
        </motion.div>
    );
}

/* --------------------------------- Page ---------------------------------- */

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
    const paidPercent = totalOrders === 0 ? 0 : (paidOrders / totalOrders) * 100;

    return (
        <div className="relative isolate min-h-screen overflow-hidden bg-[#FDF5F3] px-4 py-10 md:px-8">
            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 70% 55% at 50% 20%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 70% 55% at 50% 20%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Ambient blobs */}
            <motion.div
                animate={{ scale: [1, 1.12, 1], x: [0, 20, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-32 -top-24 -z-10 h-[360px] w-[360px] rounded-full bg-[#E8CFF0]/55 blur-[110px]"
                aria-hidden="true"
            />
            <motion.div
                animate={{ scale: [1, 1.18, 1], y: [0, -20, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#D9A94A]/12 blur-[110px]"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-7xl space-y-7">
                {/* ------------------------------ Header ------------------------------ */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#401047] via-[#4C1A63] to-[#59349A] p-7 text-white shadow-[0_25px_60px_-35px_rgba(64,16,71,0.7)] sm:p-9"
                >
                    {/* Decorative rings */}
                    <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 45,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full border-[24px] border-white/5"
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#D9A94A]/20 blur-3xl"
                        aria-hidden="true"
                    />

                    {/* Gold corner accents */}
                    <span
                        className="pointer-events-none absolute -left-2.5 -top-2.5 z-10 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />
                    <span
                        className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-10 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />

                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/90">
                                <motion.span
                                    animate={{ rotate: [0, 20, -20, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                    }}
                                    className="flex"
                                >
                                    <Sparkles
                                        size={13}
                                        className="text-[#D9A94A]"
                                    />
                                </motion.span>
                                PIXELMART ADMINISTRATION
                            </span>

                            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Admin Dashboard
                            </h1>

                            <p className="mt-2 max-w-lg text-sm leading-6 text-white/70 sm:text-base">
                                Manage your marketplace and monitor its
                                performance at a glance.
                            </p>
                        </div>

                        <div className="flex items-center gap-4 self-start sm:self-auto">
                            <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9A94A] text-[#401047]">
                                    <ShieldCheck size={20} />
                                </span>

                                <div>
                                    <p className="text-sm font-bold">
                                        Administrator
                                    </p>
                                    <p className="flex items-center gap-1.5 text-[11px] text-white/70">
                                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                                        Full marketplace access
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.header>

                {/* ------------------------------ Error ------------------------------ */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                        role="alert"
                    >
                        <p className="text-sm font-medium text-red-600">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={retry}
                            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:self-auto"
                        >
                            <RefreshCw size={15} />
                            Try again
                        </button>
                    </motion.div>
                )}

                {loading ? (
                    <>
                        {/* Loading: header already shown, skeleton the panels */}
                        <div
                            className="flex items-center justify-center gap-3 rounded-2xl border border-[#E8CFF0] bg-white/70 py-6 text-sm font-semibold text-[#77718B]"
                            role="status"
                            aria-live="polite"
                        >
                            <Loader2
                                className="animate-spin text-[#59349A]"
                                size={22}
                            />
                            Loading dashboard statistics…
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-52 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white/70 p-6"
                                    aria-hidden="true"
                                >
                                    <div className="h-12 w-12 rounded-xl bg-[#F0E7F2]" />
                                    <div className="mt-5 h-3 w-24 rounded-full bg-[#F0E7F2]" />
                                    <div className="mt-3 h-8 w-20 rounded-full bg-[#F0E7F2]" />
                                    <div className="mt-3 h-3 w-32 rounded-full bg-[#F0E7F2]" />
                                </div>
                            ))}
                        </div>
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
                                        stat={stat}
                                        index={index}
                                        value={overview[stat.key]}
                                    />
                                ))}
                            </div>
                        </section>

                        {/* -------------------- Payments + Quick Actions -------------------- */}
                        <section className="grid gap-6 lg:grid-cols-2">
                            {/* Payment Overview */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: 0.15,
                                    duration: 0.6,
                                    ease: "easeOut",
                                }}
                                className="relative isolate overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-7"
                            >
                                <div
                                    className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-[#E8CFF0]/60 blur-2xl"
                                    aria-hidden="true"
                                />

                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h2 className="text-xl font-bold text-[#401047]">
                                            Payment Overview
                                        </h2>

                                        <p className="mt-1 text-sm text-[#77718B]">
                                            Overview of completed and pending
                                            orders.
                                        </p>
                                    </div>

                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]">
                                        <CreditCard size={21} />
                                    </span>
                                </div>

                                <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
                                            animate={{
                                                width: `${paidPercent}%`,
                                            }}
                                            transition={{
                                                duration: 0.9,
                                                delay: 0.35,
                                                ease: "easeOut",
                                            }}
                                            className="h-full rounded-full bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#D9A94A]"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Quick Actions */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: 0.25,
                                    duration: 0.6,
                                    ease: "easeOut",
                                }}
                                className="relative isolate overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-7"
                            >
                                <div
                                    className="pointer-events-none absolute -bottom-16 -left-16 -z-10 h-48 w-48 rounded-full bg-[#D9A94A]/12 blur-2xl"
                                    aria-hidden="true"
                                />

                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h2 className="text-xl font-bold text-[#401047]">
                                            Quick Actions
                                        </h2>

                                        <p className="mt-1 text-sm text-[#77718B]">
                                            Quickly access important
                                            administration tasks.
                                        </p>
                                    </div>

                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBEBD9] text-[#C58A32]">
                                        <Sparkles size={20} />
                                    </span>
                                </div>

                                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                    {[
                                        {
                                            href: "/dashboard/admin/seller-applications",
                                            title: "Seller Applications",
                                            description:
                                                "Review pending applications",
                                            icon: Store,
                                            bg: "bg-[#F3EAFB]",
                                            fg: "text-[#59349A]",
                                        },
                                        {
                                            href: "/dashboard/admin/users",
                                            title: "User Management",
                                            description:
                                                "View marketplace users",
                                            icon: Users,
                                            bg: "bg-[#E8F4F9]",
                                            fg: "text-[#287A9E]",
                                        },
                                    ].map((action) => {
                                        const Icon = action.icon;

                                        return (
                                            <Link
                                                key={action.href}
                                                href={action.href}
                                                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E8CFF0] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA]/50 hover:bg-[#FDF5F3] hover:shadow-lg hover:shadow-[#59349A]/10"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span
                                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.bg} ${action.fg}`}
                                                    >
                                                        <Icon size={21} />
                                                    </span>

                                                    <div>
                                                        <p className="font-semibold text-[#401047]">
                                                            {action.title}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-[#77718B]">
                                                            {action.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8CFF0] text-[#59349A] transition-all duration-300 group-hover:border-[#8F51EA] group-hover:bg-[#59349A] group-hover:text-white">
                                                    <ArrowUpRight size={17} />
                                                </span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}
