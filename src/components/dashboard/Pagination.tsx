"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    disabled?: boolean;
    /** Label shown between the arrows, e.g. "Page 2 of 5" */
    className?: string;
}

/**
 * Shared Prev / Next pager used by every dashboard list view.
 */
export default function Pagination({
    page,
    totalPages,
    onPageChange,
    disabled = false,
    className = "",
}: PaginationProps) {
    const hasPrev = page > 1;
    const hasNext = page < totalPages;

    const buttonClass =
        "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-45";

    return (
        <nav
            aria-label="Pagination"
            className={`flex flex-wrap items-center justify-between gap-4 ${className}`}
        >
            <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={disabled || !hasPrev}
                className={`${buttonClass} border border-[#E8CFF0] bg-white text-[#59349A] hover:-translate-y-0.5 hover:border-[#8F51EA] hover:shadow-md`}
            >
                <ChevronLeft size={17} />
                Previous
            </button>

            <span className="text-sm font-semibold text-[#77718B] [font-variant-numeric:tabular-nums]">
                Page{" "}
                <span className="text-[#401047]">{page}</span> of{" "}
                <span className="text-[#401047]">
                    {Math.max(1, totalPages)}
                </span>
            </span>

            <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={disabled || !hasNext}
                className={`${buttonClass} bg-[#401047] text-white shadow-[0_8px_20px_-12px_rgba(64,16,71,0.8)] hover:-translate-y-0.5 hover:bg-[#59349A]`}
            >
                Next
                <ChevronRight size={17} />
            </button>
        </nav>
    );
}
