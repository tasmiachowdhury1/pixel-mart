"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    Users,
    Package,
    Search,
    X,
    Store,
    Sparkles,
    Gem,
    ShoppingBag,
} from "lucide-react";

interface Creator {
    sellerId: string;
    name: string;
    image: string | null;
    publishedProducts: number;
}

interface CreatorsApiResponse {
    success: boolean;
    creators: Creator[];
    message?: string;
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 65,
        scale: 0.92,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: "easeOut" as const,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 85,
        scale: 0.85,
        rotateX: 8,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: {
            duration: 0.75,
            ease: "easeOut" as const,
        },
    },
};

export default function ExploreCreatorsPage() {
    const [creators, setCreators] = useState<Creator[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchCreators = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/creators/all`
                );

                if (!response.ok) {
                    throw new Error("Failed to load creators");
                }

                const result: CreatorsApiResponse = await response.json();

                if (result.success) {
                    // `Array.isArray`, not a bare assign: `creators` is
                    // .filter()/.reduce()'d on every render below, so an
                    // undefined value would take down the whole page.
                    setCreators(
                        Array.isArray(result.creators) ? result.creators : []
                    );
                } else {
                    throw new Error(result.message || "Failed to load creators");
                }
            } catch (error) {
                console.error(error);
                setError("Unable to load creators. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchCreators();
    }, []);

    const filteredCreators = creators.filter((creator) =>
        // Legacy/Google accounts can have no `name`; `|| ""` keeps the
        // search box from crashing the page on render.
        (creator.name || "").toLowerCase().includes(search.toLowerCase())
    );

    const totalProducts = creators.reduce(
        (sum, creator) => sum + (creator.publishedProducts || 0),
        0
    );

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Decoration */}
            <motion.div
                animate={{
                    x: [0, 35, 0],
                    y: [0, 25, 0],
                    scale: [1, 1.12, 1],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8CFF0]/50 blur-3xl"
            />

            <motion.div
                animate={{
                    x: [0, -35, 0],
                    y: [0, 30, 0],
                    scale: [1, 1.15, 1],
                }}
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#D9A94A]/12 blur-3xl"
            />

            <motion.div
                animate={{ rotate: 360, scale: [1, 1.15, 1] }}
                transition={{
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="pointer-events-none absolute right-44 top-72 hidden h-24 w-24 rounded-full border border-[#8F51EA]/20 lg:block"
            />

            <motion.div
                animate={{ rotate: [45, 135, 45], y: [0, -20, 0] }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-36 top-96 hidden h-16 w-16 rounded-2xl border border-[#E8CFF0] lg:block"
            />

            {/* Floating Icons */}
            <motion.div
                animate={{ y: [0, -18, 0], rotate: [0, 15, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-[8%] top-48 hidden text-[#D9A94A]/60 lg:block"
            >
                <Sparkles size={30} />
            </motion.div>

            <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[9%] top-[420px] hidden text-[#8F51EA]/40 lg:block"
            >
                <Gem size={32} />
            </motion.div>

            <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 12, 0] }}
                transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-72 left-[5%] hidden text-[#BE3984]/30 lg:block"
            >
                <ShoppingBag size={27} />
            </motion.div>

            {/* Page Header */}
            <section className="relative px-5 pt-20 pb-12 text-center md:pt-28">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-3xl"
                >
                    <motion.span
                        variants={itemVariants}
                        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm"
                    >
                        <motion.span
                            animate={{ rotate: [0, 20, -20, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                            }}
                        >
                            <Users size={16} className="text-[#D9A94A]" />
                        </motion.span>
                        Our Creative Community
                    </motion.span>

                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl font-extrabold tracking-tight text-[#401047] md:text-5xl"
                    >
                        Explore Our{" "}
                        <motion.span
                            animate={{
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="text-[#D9A94A]"
                        >
                            Creators
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#77718B] md:text-lg"
                    >
                        Meet talented creators sharing their digital products,
                        creative resources, and inspiration with the PixelMart
                        community.
                    </motion.p>

                    {/* Search */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full border border-[#E8CFF0] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(64,16,71,0.07)] transition-all duration-300 focus-within:border-[#8F51EA] focus-within:shadow-[0_18px_45px_rgba(64,16,71,0.12)]"
                    >
                        <Search size={20} className="shrink-0 text-[#8F51EA]" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search creators by name..."
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#A18BA5]"
                        />

                        <AnimatePresence mode="wait">
                            {search ? (
                                <motion.button
                                    key="clear"
                                    initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDF5F3] text-[#59349A] transition-all duration-300 hover:bg-[#E8CFF0]"
                                >
                                    <X size={17} />
                                </motion.button>
                            ) : (
                                <motion.button
                                    key="search"
                                    initial={{ opacity: 0, scale: 0.7, x: 15 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.7, x: 15 }}
                                    type="button"
                                    className="shrink-0 rounded-full bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                >
                                    Search
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            </section>

            {/* Discover Creators */}
            <motion.section
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-7xl px-5 pb-8"
            >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="flex items-center gap-3 text-xl font-bold text-[#401047]">
                            Discover Creators
                            <motion.span
                                initial={{ width: 0 }}
                                whileInView={{ width: 40 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="h-1 rounded-full bg-[#D9A94A]"
                            />
                        </h2>

                        <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                            <Users size={13} className="text-[#8F51EA]" />
                            {search.trim()
                                ? `${filteredCreators.length} of ${creators.length} creators`
                                : `${creators.length} creators in our community`}
                        </p>
                    </div>

                    <motion.p
                        whileHover={{ scale: 1.05, y: -3 }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm"
                    >
                        <Package size={13} className="text-[#D9A94A]" />
                        {totalProducts} published products
                    </motion.p>
                </div>
            </motion.section>

            {/* Creator Cards */}
            <section className="relative mx-auto max-w-7xl px-5 pb-24">
                {loading ? (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {Array.from({ length: 6 }).map((_, index) => (
                            <motion.div
                                variants={itemVariants}
                                key={index}
                                className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7"
                            >
                                <motion.div
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                    }}
                                    className="mx-auto mb-5 h-24 w-24 rounded-full bg-[#F1E8F4]"
                                />
                                <div className="mx-auto mb-3 h-5 w-40 animate-pulse rounded bg-[#F1E8F4]" />
                                <div className="mx-auto h-4 w-28 animate-pulse rounded bg-[#F1E8F4]" />
                                <div className="mx-auto mt-4 h-8 w-40 animate-pulse rounded-full bg-[#F1E8F4]" />
                                <div className="mt-7 h-11 animate-pulse rounded-xl bg-[#F1E8F4]" />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : error ? (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center"
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8E5EF] text-[#BE3984]"
                        >
                            <Users size={27} />
                        </motion.div>

                        <p className="mt-5 font-bold text-[#401047]">{error}</p>

                        <motion.button
                            whileHover={{ scale: 1.06, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => window.location.reload()}
                            className="mt-5 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Try Again
                        </motion.button>
                    </motion.div>
                ) : filteredCreators.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center"
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                        >
                            <Search size={30} />
                        </motion.div>

                        <h3 className="mt-5 text-xl font-bold text-[#401047]">
                            No creators found
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                            Try searching with a different creator name.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.06, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => setSearch("")}
                            className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Clear Search
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key={search}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {filteredCreators.map((creator) => (
                            <motion.article
                                variants={cardVariants}
                                key={creator.sellerId}
                                whileHover={{
                                    y: -14,
                                    scale: 1.035,
                                    transition: { duration: 0.3 },
                                }}
                                className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl"
                            >
                                {/* Decorative band */}
                                <motion.div
                                    animate={{
                                        opacity: [0.65, 1, 0.65],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                    }}
                                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#E8CFF0]/70 to-transparent"
                                />

                                {/* Creator Image */}
                                <motion.div
                                    whileHover={{
                                        scale: 1.13,
                                        rotate: 5,
                                    }}
                                    transition={{ duration: 0.35 }}
                                    className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-[#E8CFF0] shadow-md"
                                >
                                    {creator.image ? (
                                        <Image
                                            src={creator.image}
                                            alt={creator.name}
                                            fill
                                            unoptimized
                                            sizes="96px"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[#59349A]">
                                            {(creator.name || "C")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    )}
                                </motion.div>

                                <h3 className="relative text-xl font-bold text-[#401047]">
                                    {creator.name}
                                </h3>

                                <p className="relative mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                    Digital Creator
                                </p>

                                <motion.div
                                    whileHover={{ scale: 1.07 }}
                                    className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-[#FDF5F3] px-4 py-2 text-sm font-medium text-[#59349A]"
                                >
                                    <motion.span
                                        animate={{ rotate: [0, 15, -15, 0] }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                    >
                                        <Package
                                            size={16}
                                            className="text-[#D9A94A]"
                                        />
                                    </motion.span>

                                    {creator.publishedProducts} Published{" "}
                                    {creator.publishedProducts === 1
                                        ? "Product"
                                        : "Products"}
                                </motion.div>

                                <Link
                                    href={`/creators/${creator.sellerId}`}
                                    className="group/link relative mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                >
                                    View Products
                                    <motion.span
                                        whileHover={{ x: 5 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ArrowRight size={17} />
                                    </motion.span>
                                </Link>

                                {/* Bottom accent */}
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileHover={{ width: "100%" }}
                                    transition={{ duration: 0.4 }}
                                    className="absolute bottom-0 left-0 h-1 bg-[#D9A94A]"
                                />
                            </motion.article>
                        ))}
                    </motion.div>
                )}

                {/* Become a Seller CTA */}
                {!loading && !error && (
                    <motion.div
                        initial={{ opacity: 0, y: 80, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        whileHover={{ y: -5 }}
                        className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-[#E8CFF0] bg-white p-8 text-center shadow-sm"
                    >
                        <motion.div
                            animate={{
                                y: [0, -8, 0],
                                rotate: [0, 8, -8, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                        >
                            <Store size={24} />
                        </motion.div>

                        <h3 className="text-lg font-bold text-[#401047]">
                            Want to become a creator?
                        </h3>

                        <p className="max-w-md text-sm leading-6 text-[#77718B]">
                            Publish your digital products and reach thousands of
                            buyers looking for their next creative resource.
                        </p>

                        <Link
                            href="/become-a-seller"
                            className="group mt-1 inline-flex items-center gap-2 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Become a Seller
                            <motion.span
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ArrowRight size={17} />
                            </motion.span>
                        </Link>
                    </motion.div>
                )}
            </section>
        </main>
    );
}