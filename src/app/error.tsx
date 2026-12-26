"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
    AlertTriangle,
    ArrowRight,
    Home,
    RotateCcw,
    Sparkles,
} from "lucide-react";

/**
 * Route-level error boundary. `retry` re-fetches and re-renders the
 * segment; `reset` clears the error state (kept as a fallback).
 */
export default function Error({
    error,
    retry,
    reset,
}: {
    error: Error & { digest?: string };
    retry?: () => void;
    reset?: () => void;
}) {
    const handleRetry = retry ?? reset ?? (() => {});

    // The UI deliberately shows no message, so this console entry is the only
    // place the real cause surfaces. `error` may not be an Error instance — a
    // value thrown in a Client Component is forwarded as-is — so log it whole
    // rather than reading `.message` off it.
    useEffect(() => {
        console.error("Route error boundary caught:", error);
    }, [error]);

    return (
        <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#FDF5F3] px-5 py-16">
            {/* Decorative background */}
            <div
                className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#E8CFF0]/50 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F3EAFB] blur-3xl"
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white shadow-lg shadow-[#59349A]/10">
                        <AlertTriangle
                            size={30}
                            className="text-[#D9A94A]"
                        />
                    </div>

                    <p className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#8F51EA]">
                        <Sparkles size={14} />
                        Something went sideways
                    </p>

                    <motion.h1
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-[clamp(3rem,10vw,5rem)] font-black leading-none tracking-tighter text-[#59349A]"
                    >
                        Oops!
                    </motion.h1>

                    <h2 className="mt-4 text-xl font-extrabold text-[#401047] sm:text-3xl">
                        We hit an unexpected error
                    </h2>

                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#77718B] sm:text-base">
                        Don&apos;t worry — your data is safe. This is usually
                        temporary, so try again, or head back to the
                        homepage and start fresh.
                    </p>

                    {error?.digest && (
                        <p className="mt-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-1.5 font-mono text-xs text-[#A69AAF]">
                            Error ID: {error.digest}
                        </p>
                    )}

                    <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={handleRetry}
                            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#59349A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#401047]"
                        >
                            <RotateCcw
                                size={17}
                                className="transition-transform duration-500 group-hover:-rotate-180"
                            />
                            Try Again
                        </button>

                        <Link
                            href="/"
                            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-bold text-[#59349A] transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg hover:shadow-[#59349A]/10"
                        >
                            <Home size={17} />
                            Back to Home
                            <ArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
