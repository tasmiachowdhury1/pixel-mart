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
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    StatCard,
    SectionCard,
    LoadingBlock,
    EmptyState,
} from "@/components/dashboard";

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
            <DashboardShell>
                <LoadingBlock label="Loading your dashboard..." />
            </DashboardShell>
        );
    }

    if (!user) {
        return (
            <DashboardShell>
                <EmptyState
                    icon={UserRound}
                    title="Please log in first"
                    description="You need an account to access your dashboard."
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

    const stats = [
        {
            title: "Total Purchases",
            value: purchaseCount,
            icon: ShoppingBag,
            color: "#59349A",
            description: "Paid orders you've completed",
        },
        {
            title: "My Reviews",
            value: reviewCount,
            icon: Star,
            color: "#B88632",
            description: "Reviews you've written",
        },
        {
            title: "Total Amount Spent",
            value: new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(totalSpent),
            icon: CreditCard,
            color: "#27866A",
            description: "Total paid purchases",
        },
        {
            title: "Downloadable Products",
            value: downloadableProducts,
            icon: Download,
            color: "#287A9E",
            description: "Unique products you've purchased",
        },
    ];

    return (
        <DashboardShell>
            {/* Page Heading */}
            <DashboardHeader
                eyebrow="Buyer Dashboard"
                icon={LayoutDashboard}
                title={`Welcome back, ${user.name}!`}
                description="Manage your purchases, reviews, and account from here."
                badge={
                    <RoleBadge
                        label="Buyer Account"
                        sublabel="Verified buyer"
                        icon={UserRound}
                    />
                }
                actions={
                    <div className="flex flex-col items-start gap-3 sm:items-end">
                        <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/15">
                                {user.image ? (
                                    <img
                                        src={user.image}
                                        alt={user.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={20} />
                                )}
                            </span>

                            <p className="max-w-[220px] truncate text-sm text-white/80">
                                {user.email}
                            </p>
                        </div>

                        <Link
                            href="/dashboard/buyer/profile"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#401047] transition hover:-translate-y-1 hover:bg-[#F3EAFB]"
                        >
                            <Settings size={17} />
                            Edit Profile
                        </Link>
                    </div>
                }
            />

            {/* Statistics */}
            <section
                aria-label="Statistics"
                className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
            >
                {stats.map((stat, index) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        color={stat.color}
                        description={stat.description}
                        index={index}
                    />
                ))}
            </section>

            {/* Quick Actions */}
            <SectionCard
                title="Quick Actions"
                icon={Sparkles}
                iconClassName="bg-[#FBEBD9] text-[#C58A32]"
            >
                <div className="grid gap-5 md:grid-cols-3">
                    <Link
                        href="/products"
                        className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.12 }}
                                transition={{ duration: 0.3 }}
                                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A] transition-colors duration-300 group-hover:bg-[#59349A] group-hover:text-white"
                            >
                                <ShoppingBag size={26} />
                            </motion.div>

                            <div>
                                <h3 className="font-bold text-[#401047]">
                                    Explore Products
                                </h3>

                                <p className="mt-1 text-sm text-[#77718B]">
                                    Discover digital products.
                                </p>
                            </div>
                        </div>

                        <motion.span
                            whileHover={{ x: 6 }}
                            transition={{ duration: 0.25 }}
                            className="flex text-[#59349A]"
                        >
                            <ArrowRight size={21} />
                        </motion.span>
                    </Link>

                    <Link
                        href="/dashboard/buyer/purchases"
                        className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            <motion.div
                                whileHover={{ rotate: -10, scale: 1.12 }}
                                transition={{ duration: 0.3 }}
                                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDF5F3] text-[#59349A] transition-colors duration-300 group-hover:bg-[#59349A] group-hover:text-white"
                            >
                                <Package size={26} />
                            </motion.div>

                            <div>
                                <h3 className="font-bold text-[#401047]">
                                    My Purchases
                                </h3>

                                <p className="mt-1 text-sm text-[#77718B]">
                                    View your purchased products.
                                </p>
                            </div>
                        </div>

                        <motion.span
                            whileHover={{ x: 6 }}
                            transition={{ duration: 0.25 }}
                            className="flex text-[#59349A]"
                        >
                            <ArrowRight size={21} />
                        </motion.span>
                    </Link>

                    {/* My Reviews */}
                    <Link
                        href="/dashboard/buyer/reviews"
                        className="group flex items-center justify-between rounded-2xl border border-[#E8CFF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            <motion.div
                                whileHover={{ rotate: 12, scale: 1.12 }}
                                transition={{ duration: 0.3 }}
                                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A] transition-colors duration-300 group-hover:bg-[#59349A] group-hover:text-white"
                            >
                                <Star size={26} />
                            </motion.div>

                            <div>
                                <h3 className="font-bold text-[#401047]">
                                    My Reviews
                                </h3>

                                <p className="mt-1 text-sm text-[#77718B]">
                                    Manage your reviews.
                                </p>
                            </div>
                        </div>

                        <motion.span
                            whileHover={{ x: 6 }}
                            transition={{ duration: 0.25 }}
                            className="flex text-[#59349A]"
                        >
                            <ArrowRight size={21} />
                        </motion.span>
                    </Link>
                </div>
            </SectionCard>

            {/* Getting Started */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-7"
            >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                            <motion.span
                                animate={{
                                    rotate: [0, 20, -20, 0],
                                    scale: [1, 1.15, 1],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex"
                            >
                                <Sparkles size={17} />
                            </motion.span>
                            Your Creative Journey
                        </div>

                        <h2 className="text-xl font-bold text-[#401047]">
                            Ready to discover something new?
                        </h2>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-[#77718B]">
                            Explore useful templates, graphics, UI kits,
                            and other digital resources from talented creators.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#59349A]"
                    >
                        Explore Now
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </motion.section>
        </DashboardShell>
    );
};

export default BuyerDashboard;
