"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

/** Animates a number from 0 to `target` (respects reduced-motion preferences). */
export function useCountUp(target: number, duration = 1100) {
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

interface StatCardProps {
    title: string;
    /** Numbers animate with a count-up, strings are rendered as-is */
    value: number | string;
    icon: LucideIcon;
    /** Accent colour, e.g. "#59349A" */
    color: string;
    description?: string;
    index?: number;
    /** Extra element rendered under the accent bar */
    footer?: React.ReactNode;
}

/**
 * Dashboard statistic tile: colour-tinted icon, count-up value, soft colour
 * wash and an accent bar that wipes in on mount.
 */
export default function StatCard({
    title,
    value,
    icon: Icon,
    color,
    description,
    index = 0,
    footer,
}: StatCardProps) {
    const numericValue = typeof value === "number" ? value : null;
    const countUp = useCountUp(numericValue ?? 0);
    const displayValue =
        numericValue === null ? value : countUp.toLocaleString();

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
                style={{ backgroundColor: `${color}30` }}
                aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-3">
                <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-inset ring-white/70"
                    style={{
                        backgroundColor: `${color}15`,
                        color: color,
                    }}
                >
                    <Icon size={23} />
                </motion.div>

                <motion.span
                    whileHover={{ x: 4, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="flex"
                >
                    <ArrowUpRight
                        size={20}
                        style={{ color: color, opacity: 0.45 }}
                        className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                </motion.span>
            </div>

            <p className="mt-5 text-sm font-medium text-[#77718B]">{title}</p>

            <h2
                className="mt-1 text-3xl font-extrabold tracking-tight text-[#401047] [font-variant-numeric:tabular-nums]"
                style={{ textShadow: `0 18px 30px ${color}18` }}
            >
                {displayValue}
            </h2>

            {description && (
                <p className="mt-2 text-xs text-[#9990A3]">{description}</p>
            )}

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
                    background: `linear-gradient(90deg, ${color}, transparent)`,
                }}
            />

            {footer}
        </motion.div>
    );
}
