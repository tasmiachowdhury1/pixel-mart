"use client";

import { motion } from "framer-motion";

interface DashboardShellProps {
    children: React.ReactNode;
    /** Extra classes for the <main> element */
    className?: string;
    /** Wider container for data-heavy pages (tables, grids) */
    wide?: boolean;
    /** Max width override */
    maxWidth?: string;
}

/**
 * Shared page frame for every dashboard route: cream background, soft dot
 * texture, ambient blobs and a centred content column.
 */
export default function DashboardShell({
    children,
    className = "",
    wide = false,
    maxWidth,
}: DashboardShellProps) {
    const containerWidth = maxWidth
        ? maxWidth
        : wide
            ? "max-w-[1400px]"
            : "max-w-7xl";

    return (
        <main
            className={`relative isolate min-h-screen overflow-hidden bg-[#FDF5F3] px-4 py-10 md:px-8 ${className}`}
        >
            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 75% 55% at 50% 15%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 75% 55% at 50% 15%, black, transparent)",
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

            <div
                className={`relative mx-auto space-y-7 ${containerWidth}`}
            >
                {children}
            </div>
        </main>
    );
}
