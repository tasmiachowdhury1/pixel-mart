"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, type LucideIcon } from "lucide-react";

interface DashboardHeaderProps {
    eyebrow?: string;
    title: React.ReactNode;
    description?: string;
    /** Small icon shown inside the eyebrow pill (defaults to Sparkles) */
    icon?: LucideIcon;
    /** Back link rendered above the heading */
    backHref?: string;
    backLabel?: string;
    /** Right-hand content, e.g. a role badge */
    badge?: React.ReactNode;
    /** Extra buttons rendered under the badge */
    actions?: React.ReactNode;
    className?: string;
}

/**
 * Purple gradient banner used at the top of every dashboard page:
 * gold corner accents, rotating ring, sparkle eyebrow and a badge slot.
 */
export default function DashboardHeader({
    eyebrow,
    title,
    description,
    icon: EyebrowIcon = Sparkles,
    backHref,
    backLabel,
    badge,
    actions,
    className = "",
}: DashboardHeaderProps) {
    return (
        <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#401047] via-[#4C1A63] to-[#59349A] p-7 text-white shadow-[0_25px_60px_-35px_rgba(64,16,71,0.7)] sm:p-9 ${className}`}
        >
            {/* Decorative ring */}
            <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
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
                    {backHref && (
                        <Link
                            href={backHref}
                            className="group mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 transition hover:bg-white/20"
                        >
                            <motion.span
                                whileHover={{ x: -5 }}
                                transition={{ duration: 0.25 }}
                                className="flex"
                            >
                                <ArrowLeft size={13} />
                            </motion.span>
                            {backLabel ?? "Back"}
                        </Link>
                    )}

                    {eyebrow && (
                        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/90">
                            <motion.span
                                animate={{ rotate: [0, 20, -20, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="flex"
                            >
                                <EyebrowIcon
                                    size={13}
                                    className="text-[#D9A94A]"
                                />
                            </motion.span>
                            {eyebrow}
                        </span>
                    )}

                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {title}
                    </h1>

                    {description && (
                        <p className="mt-2 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
                            {description}
                        </p>
                    )}
                </div>

                {(badge || actions) && (
                    <div className="flex flex-col items-start gap-3 self-start sm:items-end sm:self-auto">
                        {badge}
                        {actions}
                    </div>
                )}
            </div>
        </motion.header>
    );
}

/**
 * Glass "role" badge shown on the right of a DashboardHeader.
 */
export function RoleBadge({
    label,
    sublabel,
    icon: Icon = Sparkles,
    iconClassName = "bg-[#D9A94A] text-[#401047]",
}: {
    label: string;
    sublabel?: string;
    icon?: LucideIcon;
    iconClassName?: string;
}) {
    return (
        <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
            <motion.span
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ rotate: 10, scale: 1.12 }}
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClassName}`}
            >
                <Icon size={20} />
            </motion.span>

            <div>
                <p className="text-sm font-bold">{label}</p>
                {sublabel && (
                    <p className="flex items-center gap-1.5 text-[11px] text-white/70">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                        {sublabel}
                    </p>
                )}
            </div>
        </div>
    );
}
