"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Home,
    LayoutDashboard,
    LockKeyhole,
    LogIn,
    Sparkles,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

type UserRole = "buyer" | "seller" | "admin";

const dashboardRoutes: Record<UserRole, string> = {
    buyer: "/dashboard/buyer",
    seller: "/dashboard/seller",
    admin: "/dashboard/admin",
};

const UnauthorizedContent = () => {
    const { data: session, isPending } = authClient.useSession();

    const sessionUser = session?.user as
        | { role?: UserRole }
        | undefined;

    const role: UserRole = sessionUser?.role || "buyer";
    const dashboardHref = sessionUser
        ? dashboardRoutes[role]
        : "/login?callbackURL=/dashboard/buyer";

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FDF5F3] px-5 py-16">
            {/* Decorative background */}
            <div
                className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#E8CFF0]/50 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F3EAFB] blur-3xl"
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white shadow-lg shadow-[#59349A]/10">
                        <LockKeyhole size={30} className="text-[#59349A]" />
                    </div>

                    <p className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#8F51EA]">
                        <Sparkles size={14} />
                        Access restricted
                    </p>

                    <div className="relative mb-4">
                        <motion.h1
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="text-[clamp(6rem,20vw,11rem)] font-black leading-none tracking-tighter text-[#59349A]"
                        >
                            401
                        </motion.h1>

                        <span
                            className="absolute -right-1 top-2 text-[#D9A94A] sm:right-16 sm:top-5"
                            aria-hidden="true"
                        >
                            <Sparkles size={30} />
                        </span>
                    </div>

                    <h2 className="text-2xl font-extrabold text-[#401047] sm:text-4xl">
                        You Need to Sign In
                    </h2>

                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#77718B] sm:text-base">
                        This page is only available to logged-in members of
                        PixelMart. Sign in with your account to continue —
                        or head back to the marketplace and explore
                        something new.
                    </p>

                    {/* Decorative lock illustration */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="mx-auto my-9 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#E8CFF0] bg-white shadow-xl shadow-[#59349A]/10"
                    >
                        <LockKeyhole
                            size={42}
                            className="text-[#8F51EA]"
                        />
                    </motion.div>

                    <div className="flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            href="/"
                            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#59349A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#401047]"
                        >
                            <Home size={17} />
                            Back to Home
                            <ArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href={dashboardHref}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-bold text-[#59349A] transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg hover:shadow-[#59349A]/10"
                        >
                            {isPending ? (
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#59349A]/30 border-t-[#59349A]" />
                            ) : sessionUser ? (
                                <LayoutDashboard size={17} />
                            ) : (
                                <LogIn size={17} />
                            )}
                            Go to Dashboard
                        </Link>
                    </div>

                    <Link
                        href="/login"
                        className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#77718B] transition-colors hover:text-[#59349A]"
                    >
                        <ArrowLeft size={14} />
                        Sign in to unlock your dashboard
                    </Link>
                </motion.div>
            </div>
        </main>
    );
};

export default UnauthorizedContent;
