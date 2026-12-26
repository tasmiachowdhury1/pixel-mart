"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Package,
    Store,
    Star,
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

interface CreatorProduct {
    _id: string;
    name: string;
    thumbnail: string;
    category: string;
    price: number;
    discountPrice?: number;
    sellerId?: string;
    sellerName?: string;
    averageRating?: number;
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
            staggerChildren: 0.16,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 45,
    },
    visible: {
        opacity: 1,
        y: 0,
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

export default function CreatorProfilePage() {
    const params = useParams<{ sellerId: string }>();

    const [creator, setCreator] = useState<Creator | null>(null);
    const [products, setProducts] = useState<CreatorProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCreator = async () => {
            try {
                setLoading(true);
                setError("");

                const apiUrl = process.env.NEXT_PUBLIC_API_URL;

                const creatorsResponse = await fetch(
                    `${apiUrl}/api/creators/all`
                );

                if (!creatorsResponse.ok) {
                    throw new Error("Failed to load creator.");
                }

                const creatorsResult: CreatorsApiResponse =
                    await creatorsResponse.json();

                const found = (creatorsResult.creators || []).find(
                    (item) => item.sellerId === params.sellerId
                );

                if (!found) {
                    throw new Error(
                        creatorsResult.message ||
                        "This creator could not be found."
                    );
                }

                setCreator(found);

                // Products are a best-effort load so a missing
                // endpoint never breaks the profile header.
                try {
                    const productsResponse = await fetch(
                        `${apiUrl}/api/products?status=approved`
                    );

                    if (productsResponse.ok) {
                        const productsResult = await productsResponse.json();
                        const all: CreatorProduct[] = Array.isArray(
                            productsResult.products
                        )
                            ? productsResult.products
                            : [];

                        const byId = all.filter(
                            (product) => product.sellerId === params.sellerId
                        );

                        setProducts(
                            byId.length > 0
                                ? byId
                                : all.filter(
                                    (product) =>
                                        !!product.sellerName &&
                                        product.sellerName === found.name
                                )
                        );
                    }
                } catch (productsError) {
                    console.error(productsError);
                    setProducts([]);
                }
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        if (params.sellerId) {
            fetchCreator();
        }
    }, [params.sellerId]);

    const categoryCount = useMemo(
        () =>
            new Set(
                products.map((product) => product.category).filter(Boolean)
            ).size,
        [products]
    );

    if (loading) {
        return (
            <main className="min-h-screen bg-[#FDF5F3] px-5 py-10 md:px-8 lg:py-14">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-9 w-40 animate-pulse rounded-full bg-white"
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mt-6 flex items-center gap-4 rounded-3xl border border-[#E8CFF0] bg-white px-6 py-7 md:px-9"
                    >
                        <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="h-16 w-16 shrink-0 rounded-full bg-[#F1E8F4]"
                        />

                        <div className="flex-1 space-y-3">
                            <div className="h-5 w-28 animate-pulse rounded-full bg-[#F1E8F4]" />
                            <div className="h-7 w-52 animate-pulse rounded bg-[#F1E8F4]" />
                            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[#F1E8F4]" />
                        </div>

                        <div className="hidden gap-3 md:flex">
                            <div className="h-16 w-28 animate-pulse rounded-2xl bg-[#F1E8F4]" />
                            <div className="h-16 w-28 animate-pulse rounded-2xl bg-[#F1E8F4]" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-12 h-8 w-64 animate-pulse rounded-lg bg-white"
                    />

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {Array.from({ length: 6 }).map((_, index) => (
                            <motion.div
                                variants={itemVariants}
                                key={index}
                                className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white"
                            >
                                <div className="aspect-[4/3] animate-pulse bg-[#F3E9F6]" />
                                <div className="space-y-3 p-5">
                                    <div className="h-3 w-1/3 rounded bg-[#E8CFF0]" />
                                    <div className="h-5 w-3/4 rounded bg-[#E8CFF0]" />
                                    <div className="h-9 w-full rounded bg-[#E8CFF0]" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </main>
        );
    }

    if (error || !creator) {
        return (
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-6 text-center"
            >
                <motion.div
                    initial={{ scale: 0.5, rotate: -25 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 180 }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                >
                    <Store size={30} />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-2xl font-bold text-[#401047]"
                >
                    Creator Not Found
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]"
                >
                    {error || "This creator profile is not available."}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Link
                        href="/creators"
                        className="mt-7 inline-block rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                    >
                        Explore Creators
                    </Link>
                </motion.div>
            </motion.main>
        );
    }

    const formatPrice = (price: number) =>
        `$${(Number(price) || 0).toFixed(2)}`;

    const initial = (creator.name || "C").charAt(0).toUpperCase();

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Decoration */}
            <motion.div
                animate={{
                    x: [0, 35, 0],
                    y: [0, 25, 0],
                    scale: [1, 1.15, 1],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#E8CFF0]/45 blur-3xl"
            />

            <motion.div
                animate={{
                    x: [0, -30, 0],
                    y: [0, 35, 0],
                    scale: [1, 1.12, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-40 top-56 h-96 w-96 rounded-full bg-[#D9A94A]/10 blur-3xl"
            />

            <motion.div
                animate={{ rotate: [45, 135, 225, 405] }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute left-1/2 top-[26rem] hidden h-24 w-24 -translate-x-1/2 rotate-45 rounded-2xl border border-[#E8CFF0] lg:block"
            />

            {/* Floating Icons */}
            <motion.div
                animate={{ y: [0, -18, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-[8%] top-64 hidden text-[#D9A94A]/60 lg:block"
            >
                <Sparkles size={30} />
            </motion.div>

            <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-[8%] top-[35rem] hidden text-[#8F51EA]/40 lg:block"
            >
                <Gem size={32} />
            </motion.div>

            <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute bottom-72 left-[5%] hidden text-[#BE3984]/30 lg:block"
            >
                <ShoppingBag size={27} />
            </motion.div>

            <section className="relative mx-auto max-w-6xl px-5 py-10 md:px-8 lg:py-14">

                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, x: -35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Link
                        href="/creators"
                        className="group inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:text-[#401047]"
                    >
                        <ArrowLeft
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        />
                        Back to Creators
                    </Link>
                </motion.div>

                {/* Creator Header */}
                <motion.div
                    initial={{ opacity: 0, y: 65, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className="relative mt-6 overflow-hidden rounded-3xl bg-[#401047] px-6 py-7 shadow-[0_25px_60px_rgba(64,16,71,0.25)] md:px-9 md:py-8"
                >

                    {/* Pixel grid texture */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1.2px,transparent_1.2px)] [background-size:18px_18px] opacity-50" />

                    {/* Glows */}
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.35, 0.6, 0.35],
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#8F51EA]/45 blur-3xl"
                    />

                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.45, 0.2],
                        }}
                        transition={{ duration: 7, repeat: Infinity }}
                        className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-[#D9A94A]/25 blur-3xl"
                    />

                    {/* Gold corner accent */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: 144 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="pointer-events-none absolute left-0 top-0 h-1.5 bg-gradient-to-r from-[#D9A94A] to-transparent"
                    />

                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                        {/* Identity */}
                        <div className="flex items-center gap-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 150,
                                    damping: 12,
                                    delay: 0.2,
                                }}
                                whileHover={{ scale: 1.12, rotate: 8 }}
                                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D9A94A]/70 bg-[#E8CFF0] shadow-[0_10px_25px_rgba(0,0,0,0.3)]"
                            >
                                {creator.image ? (
                                    <Image
                                        src={creator.image}
                                        alt={creator.name}
                                        fill
                                        unoptimized
                                        sizes="64px"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-xl font-extrabold text-[#59349A]">
                                        {initial}
                                    </div>
                                )}
                            </motion.div>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="min-w-0"
                            >
                                <motion.span
                                    variants={itemVariants}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A94A] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#401047]"
                                >
                                    <Store size={11} />
                                    Creator
                                </motion.span>

                                <motion.h1
                                    variants={itemVariants}
                                    className="mt-2 truncate text-2xl font-extrabold tracking-tight text-white md:text-3xl"
                                >
                                    {creator.name}
                                </motion.h1>

                                <motion.p
                                    variants={itemVariants}
                                    className="mt-1 truncate text-sm text-white/60"
                                >
                                    Digital products & creative resources
                                </motion.p>
                            </motion.div>
                        </div>

                        {/* Stats */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="flex items-center gap-3"
                        >
                            <motion.div
                                variants={itemVariants}
                                whileHover={{ y: -7, scale: 1.06 }}
                                className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center"
                            >
                                <motion.p
                                    initial={{ scale: 0.5 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.6, type: "spring" }}
                                    className="text-xl font-extrabold text-[#D9A94A]"
                                >
                                    {creator.publishedProducts}
                                </motion.p>
                                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                                    Products
                                </p>
                            </motion.div>

                            <motion.div
                                variants={itemVariants}
                                whileHover={{ y: -7, scale: 1.06 }}
                                className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center"
                            >
                                <motion.p
                                    initial={{ scale: 0.5 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.75, type: "spring" }}
                                    className="text-xl font-extrabold text-white"
                                >
                                    {categoryCount}
                                </motion.p>
                                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                                    {categoryCount === 1
                                        ? "Category"
                                        : "Categories"}
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Products */}
                <motion.div
                    initial={{ opacity: 0, y: 45 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mt-12 flex flex-wrap items-end justify-between gap-4"
                >
                    <div>
                        <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                            Published Products
                            <motion.span
                                initial={{ width: 0 }}
                                whileInView={{ width: 40 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="h-1 rounded-full bg-[#D9A94A]"
                            />
                        </h2>

                        <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                            <Package size={13} className="text-[#8F51EA]" />
                            {products.length}{" "}
                            {products.length === 1 ? "product" : "products"} by{" "}
                            {creator.name}
                        </p>
                    </div>

                    {products.length > 0 && (
                        <motion.div whileHover={{ y: -4, scale: 1.03 }}>
                            <Link
                                href="/products"
                                className="group inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:text-[#401047]"
                            >
                                Browse marketplace
                                <ArrowRight
                                    size={15}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>
                    )}
                </motion.div>

                {products.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 45, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        className="mt-6 flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center"
                    >
                        <motion.div
                            animate={{
                                y: [0, -10, 0],
                                rotate: [0, 8, -8, 0],
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                        >
                            <Package size={30} />
                        </motion.div>

                        <h3 className="mt-5 text-xl font-bold text-[#401047]">
                            No published products yet
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                            {creator.name} has not published anything so far.
                            Explore the marketplace while you wait.
                        </p>

                        <motion.div
                            whileHover={{ scale: 1.06, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-6"
                        >
                            <Link
                                href="/products"
                                className="inline-block rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                            >
                                Explore Products
                            </Link>
                        </motion.div>
                    </motion.div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                    >
                        {products.map((product) => {
                            const discount =
                                product.discountPrice != null &&
                                    product.discountPrice < product.price
                                    ? Math.round(
                                        (1 -
                                            product.discountPrice /
                                            product.price) *
                                        100
                                    )
                                    : 0;

                            return (
                                <motion.article
                                    variants={cardVariants}
                                    key={product._id}
                                    whileHover={{
                                        y: -13,
                                        scale: 1.025,
                                        transition: { duration: 0.3 },
                                    }}
                                    className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl"
                                >
                                    {/* Top accent */}
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileHover={{ width: "100%" }}
                                        transition={{ duration: 0.5 }}
                                        className="absolute left-0 top-0 z-10 h-1 bg-[#D9A94A]"
                                    />

                                    {/* Product Image */}
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FDF5F3]">
                                        {product.thumbnail ? (
                                            <motion.div
                                                className="absolute inset-0"
                                                whileHover={{ scale: 1.12 }}
                                                transition={{ duration: 0.6 }}
                                            >
                                                <Image
                                                    src={product.thumbnail}
                                                    alt={product.name}
                                                    fill
                                                    unoptimized
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                    className="object-cover"
                                                />
                                            </motion.div>
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <motion.div
                                                    whileHover={{
                                                        rotate: 12,
                                                        scale: 1.15,
                                                    }}
                                                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0]"
                                                >
                                                    <Package
                                                        size={30}
                                                        className="text-[#59349A]"
                                                    />
                                                </motion.div>
                                            </div>
                                        )}

                                        {/* Hover overlay */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            className="absolute inset-0 bg-gradient-to-t from-[#401047]/60 via-[#401047]/10 to-transparent"
                                        />

                                        <span className="absolute left-3 top-3 rounded-full border border-[#E8CFF0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm backdrop-blur-sm">
                                            {product.category}
                                        </span>

                                        {discount > 0 && (
                                            <motion.span
                                                initial={{ opacity: 0, scale: 0.5, x: 20 }}
                                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="absolute right-3 top-3 rounded-full bg-[#D9A94A] px-3 py-1.5 text-xs font-extrabold text-[#401047] shadow-sm"
                                            >
                                                {discount}% OFF
                                            </motion.span>
                                        )}

                                        <motion.div
                                            initial={{ opacity: 0, y: 15 }}
                                            whileHover={{ opacity: 1, y: 0 }}
                                            className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#401047] shadow-lg"
                                        >
                                            <ArrowRight size={20} />
                                        </motion.div>
                                    </div>

                                    {/* Product Information */}
                                    <div className="p-5">
                                        <div className="flex items-center">
                                            <motion.span
                                                whileHover={{ scale: 1.1, rotate: -3 }}
                                                className="flex items-center gap-1.5 rounded-full bg-[#FDF5F3] px-3 py-1.5 text-xs font-bold text-[#401047]"
                                            >
                                                <Star
                                                    size={13}
                                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                                />
                                                {product.averageRating?.toFixed(
                                                    1
                                                ) ?? "New"}
                                            </motion.span>
                                        </div>

                                        <h3 className="mt-3 line-clamp-1 text-lg font-bold text-[#401047] transition-colors group-hover:text-[#8F51EA]">
                                            {product.name}
                                        </h3>

                                        <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#F0E7F2] pt-4">
                                            <div className="flex flex-col">
                                                {product.discountPrice != null ? (
                                                    <>
                                                        <span className="text-xl font-extrabold text-[#401047]">
                                                            {formatPrice(
                                                                product.discountPrice
                                                            )}
                                                        </span>

                                                        <span className="text-xs text-[#A18BA5] line-through">
                                                            {formatPrice(
                                                                product.price
                                                            )}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <span className="text-xl font-extrabold text-[#401047]">
                                                        {formatPrice(
                                                            product.price
                                                        )}
                                                    </span>
                                                )}
                                            </div>

                                            <motion.div
                                                whileHover={{ scale: 1.06, y: -3 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Link
                                                    href={`/products/${product._id}`}
                                                    className="block rounded-lg bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A]"
                                                >
                                                    View Details
                                                </Link>
                                            </motion.div>
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </motion.div>
                )}
            </section>
        </main>
    );
}