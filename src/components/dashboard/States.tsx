"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Loader2, RefreshCw, type LucideIcon } from "lucide-react";
import Link from "next/link";

/* ------------------------------- Back link -------------------------------- */

export function BackLink({
    href,
    label = "Back to Dashboard",
    className = "",
}: {
    href: string;
    label?: string;
    className?: string;
}) {
    return (
        <Link
            href={href}
            className={`group inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8F51EA] hover:shadow-md ${className}`}
        >
            <motion.span
                whileHover={{ x: -5 }}
                transition={{ duration: 0.25 }}
                className="flex"
            >
                <ArrowLeft size={16} />
            </motion.span>
            {label}
        </Link>
    );
}

/* -------------------------------- Loading --------------------------------- */

export function LoadingBlock({
    label = "Loading…",
    className = "",
}: {
    label?: string;
    className?: string;
}) {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex items-center justify-center gap-3 rounded-3xl border border-[#E8CFF0] bg-white/70 py-10 text-sm font-semibold text-[#77718B] ${className}`}
        >
            <Loader2 size={22} className="animate-spin text-[#59349A]" />
            {label}
        </div>
    );
}

/** Skeleton placeholders shaped like the stat cards they replace. */
export function StatsSkeleton({
    count = 4,
    className = "",
}: {
    count?: number;
    className?: string;
}) {
    // Literal class names so Tailwind can see them
    const columnClasses =
        count <= 2 ? "sm:grid-cols-2" : count === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4";

    return (
        <div
            aria-hidden="true"
            className={`grid gap-5 sm:grid-cols-2 ${columnClasses} ${className}`}
        >
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className="h-52 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white/70 p-6"
                >
                    <div className="h-12 w-12 rounded-xl bg-[#F0E7F2]" />
                    <div className="mt-5 h-3 w-24 rounded-full bg-[#F0E7F2]" />
                    <div className="mt-3 h-8 w-20 rounded-full bg-[#F0E7F2]" />
                    <div className="mt-3 h-3 w-32 rounded-full bg-[#F0E7F2]" />
                </div>
            ))}
        </div>
    );
}

/* --------------------------------- Error ---------------------------------- */

export function ErrorBanner({
    message,
    onRetry,
    className = "",
}: {
    message: string;
    onRetry?: () => void;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className={`flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between ${className}`}
        >
            <p className="text-sm font-medium text-red-600">{message}</p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:self-auto"
                >
                    <RefreshCw size={15} />
                    Try again
                </button>
            )}
        </motion.div>
    );
}

/* ------------------------------ Empty state ------------------------------- */

export function EmptyState({
    icon: Icon,
    title,
    description,
    action,
    className = "",
}: {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#E8CFF0] bg-[#FFFCFD] px-6 py-14 text-center ${className}`}
        >
            <motion.span
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]"
            >
                <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="flex"
                >
                    <Icon size={30} strokeWidth={1.8} />
                </motion.span>
            </motion.span>

            <h3 className="text-lg font-bold text-[#401047]">{title}</h3>

            {description && (
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                    {description}
                </p>
            )}

            {action && <div className="mt-6">{action}</div>}
        </motion.div>
    );
}
