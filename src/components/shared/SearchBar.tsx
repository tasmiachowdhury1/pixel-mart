"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

interface SearchBarProps {
    /** Extra classes merged onto the wrapper (e.g. width constraints). */
    className?: string;
    placeholder?: string;
    autoFocus?: boolean;
    /** Pre-fills the input (useful when landing with a keyword already). */
    initialQuery?: string;
    /** Optional quick-search chips rendered underneath the bar. */
    chips?: string[];
    chipLabel?: string;
}

/**
 * Pill search field that redirects to the Explore Products page with the
 * keyword in the URL (`/products?search=...`).
 */
export default function SearchBar({
    className = "",
    placeholder = "Search products, creators, software, fonts...",
    autoFocus = false,
    initialQuery = "",
    chips = [],
    chipLabel = "Try",
}: SearchBarProps) {
    const router = useRouter();
    const [query, setQuery] = useState(initialQuery);

    const goToResults = (value: string) => {
        const keyword = value.trim();

        if (!keyword) return;

        setQuery(keyword);
        router.push(`/products?search=${encodeURIComponent(keyword)}`);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        goToResults(query);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className={`w-full ${className}`}
        >
            <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 rounded-full border border-[#E8CFF0] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(64,16,71,0.07)] transition-all duration-300 focus-within:border-[#8F51EA] focus-within:shadow-[0_18px_45px_rgba(64,16,71,0.12)]"
            >
                <Search className="shrink-0 text-[#8F51EA]" size={20} />

                <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={placeholder}
                    autoFocus={autoFocus}
                    aria-label="Search products"
                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#A18BA5]"
                />

                <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex shrink-0 items-center gap-2 rounded-full bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A]"
                >
                    <Search size={16} />
                    Search
                </motion.button>
            </form>

            {chips.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center justify-start gap-2">
                    <span className="text-xs font-medium text-[#A18BA5]">
                        {chipLabel}
                    </span>

                    {chips.map((chip) => (
                        <motion.button
                            key={chip}
                            type="button"
                            whileHover={{ y: -3, scale: 1.05 }}
                            whileTap={{ scale: 0.93 }}
                            onClick={() => goToResults(chip)}
                            className="rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:shadow-sm"
                        >
                            {chip}
                        </motion.button>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
