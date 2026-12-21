"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface SectionCardProps {
    title: string;
    description?: string;
    /** Icon tile shown on the right of the heading */
    icon?: LucideIcon;
    /** Classes for the icon tile */
    iconClassName?: string;
    /** Right-hand controls (buttons, counts, refresh) */
    action?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    /** Animation delay in seconds */
    delay?: number;
}

/**
 * White panel with a heading row — used for every dashboard section
 * (lists, forms, filters, summaries).
 */
export default function SectionCard({
    title,
    description,
    icon: Icon,
    iconClassName = "bg-[#F3EAFB] text-[#59349A]",
    action,
    children,
    className = "",
    delay = 0,
}: SectionCardProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6, ease: "easeOut" }}
            className={`relative isolate overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-7 ${className}`}
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <h2 className="text-xl font-bold text-[#401047]">{title}</h2>

                    {description && (
                        <p className="mt-1 text-sm text-[#77718B]">
                            {description}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    {action}
                    {Icon && (
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5, rotate: -25 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{
                                delay: delay + 0.2,
                                duration: 0.5,
                                ease: "easeOut",
                            }}
                            whileHover={{ rotate: 10, scale: 1.12 }}
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
                        >
                            <Icon size={21} />
                        </motion.span>
                    )}
                </div>
            </div>

            <div className="mt-6">{children}</div>
        </motion.section>
    );
}
