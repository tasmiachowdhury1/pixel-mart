"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
    Search,
    SlidersHorizontal,
    Star,
    Package,
    ArrowUpDown,
    ArrowUpRight,
    X,
    Sparkles,
    ShoppingBag,
    Gem,
    DollarSign,
    FileText,
} from "lucide-react";
import Pagination from "@/components/dashboard/Pagination";
import AiRecommendations from "@/components/products/AiRecommendations";

/* --------------------------------- Types --------------------------------- */

interface Product {
    _id: string;
    name: string;
    description?: string;
    thumbnail: string;
    category: string;
    price: number;
    discountPrice?: number;
    sellerName: string;
    averageRating?: number;
}

interface PaginationInfo {
    totalProducts: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
}

interface ProductsApiResponse {
    success: boolean;
    products: Product[];
    message?: string;
    pagination?: Partial<PaginationInfo>;
    total?: number;
    page?: number;
    totalPages?: number;
    pageSize?: number;
}

interface CategoriesApiResponse {
    success: boolean;
    categories?: Array<{ name?: string }>;
    data?: Array<{ name?: string }>;
}

/* -------------------------------- Constants ------------------------------- */

const PAGE_SIZE = 12;
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const RATING_OPTIONS = [
    { value: "", label: "Any Rating" },
    { value: "4", label: "4★ & up" },
    { value: "3", label: "3★ & up" },
    { value: "2", label: "2★ & up" },
];

const FILE_TYPE_OPTIONS = [
    "ZIP",
    "PDF",
    "FIG",
    "PSD",
    "PPTX",
    "AI",
    "DOCX",
    "SKETCH",
];

const SORT_OPTIONS = [
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "best-selling", label: "Best Selling" },
    { value: "rating", label: "Top Rated" },
];

const DEFAULT_SORT = "newest";

/* ------------------------------- Animations ------------------------------- */

const heroIconAnimation = {
    animate: {
        y: [0, -16, 0],
        rotate: [0, 12, -12, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut" as const,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 90,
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

/* ------------------------------ Page Content ------------------------------ */

const ExploreProducts = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    /* ------------------------- URL-driven filter state ------------------------ */

    const urlSearch = searchParams.get("search") ?? "";
    const urlCategory = searchParams.get("category") ?? "All";
    const urlMinPrice = searchParams.get("minPrice") ?? "";
    const urlMaxPrice = searchParams.get("maxPrice") ?? "";
    const urlRating = searchParams.get("rating") ?? "";
    const urlFileType = searchParams.get("fileType") ?? "";
    const urlSortParam = searchParams.get("sort") ?? DEFAULT_SORT;
    const urlPage = Math.max(
        1,
        Number.parseInt(searchParams.get("page") ?? "1", 10) || 1
    );

    const sortValue = SORT_OPTIONS.some((option) => option.value === urlSortParam)
        ? urlSortParam
        : DEFAULT_SORT;
    const ratingValue = RATING_OPTIONS.some((option) => option.value === urlRating)
        ? urlRating
        : "";
    const fileTypeValue = FILE_TYPE_OPTIONS.includes(urlFileType)
        ? urlFileType
        : "";

    /** Merge changes into the URL. Any change resets pagination to page 1. */
    const updateParams = useCallback(
        (
            changes: Record<string, string>,
            options: { resetPage?: boolean } = {}
        ) => {
            const { resetPage = true } = options;

            const params = new URLSearchParams(searchParams.toString());

            Object.entries(changes).forEach(([key, value]) => {
                if (value === "") {
                    params.delete(key);
                } else {
                    params.set(key, value);
                }
            });

            if (resetPage && !("page" in changes)) {
                params.delete("page");
            }

            const queryString = params.toString();

            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        },
        [searchParams, pathname, router]
    );

    /* ------------------------------ Server data ------------------------------ */

    const [products, setProducts] = useState<Product[]>([]);
    const [pagination, setPagination] = useState<PaginationInfo>({
        totalProducts: 0,
        currentPage: 1,
        totalPages: 1,
        pageSize: PAGE_SIZE,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryKey, setRetryKey] = useState(0);

    const [categories, setCategories] = useState<string[]>(["All"]);

    // Fetch the category list once — used by the chips row and the sidebar.
    useEffect(() => {
        let cancelled = false;

        const fetchCategories = async () => {
            try {
                const response = await fetch(`${API_URL}/api/categories`);

                if (!response.ok) return;

                const result: CategoriesApiResponse = await response.json();
                const list = result.categories ?? result.data ?? [];
                const names = list
                    .map((category) => category?.name)
                    .filter((name): name is string => Boolean(name));

                if (!cancelled && names.length > 0) {
                    setCategories(["All", ...names]);
                }
            } catch (err) {
                console.error("Categories fetch error:", err);
            }
        };

        fetchCategories();

        return () => {
            cancelled = true;
        };
    }, []);

    // Fetch products whenever any URL filter changes.
    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams();

                if (urlSearch) params.set("search", urlSearch);
                if (urlCategory && urlCategory !== "All") {
                    params.set("category", urlCategory);
                }
                if (urlMinPrice) params.set("minPrice", urlMinPrice);
                if (urlMaxPrice) params.set("maxPrice", urlMaxPrice);
                if (urlRating) params.set("minRating", urlRating);
                if (urlFileType) params.set("fileType", urlFileType);
                if (sortValue !== DEFAULT_SORT) params.set("sort", sortValue);
                params.set("page", String(urlPage));
                params.set("limit", String(PAGE_SIZE));

                const response = await fetch(
                    `${API_URL}/api/products?${params.toString()}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to load products.");
                }

                const result: ProductsApiResponse = await response.json();

                if (!result.success || !Array.isArray(result.products)) {
                    throw new Error(
                        result.message || "Invalid products response."
                    );
                }

                const list = result.products;
                const info = result.pagination ?? {};

                setProducts(list);
                setPagination({
                    totalProducts:
                        info.totalProducts ?? result.total ?? list.length,
                    currentPage:
                        info.currentPage ?? result.page ?? urlPage,
                    totalPages:
                        info.totalPages ?? result.totalPages ?? 1,
                    pageSize: info.pageSize ?? result.pageSize ?? PAGE_SIZE,
                });
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }

                console.error("Products fetch error:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => controller.abort();
    }, [
        urlSearch,
        urlCategory,
        urlMinPrice,
        urlMaxPrice,
        urlRating,
        urlFileType,
        sortValue,
        urlPage,
        retryKey,
    ]);

    /* --------------------------- Local input states -------------------------- */

    const [searchInput, setSearchInput] = useState(urlSearch);
    const [minPriceInput, setMinPriceInput] = useState(urlMinPrice);
    const [maxPriceInput, setMaxPriceInput] = useState(urlMaxPrice);

    // Re-sync the local inputs when the URL changes from the outside
    // (browser back/forward, Clear Filters, a search submitted elsewhere).
    // Adjusted during render per React's "adjust state when a prop changes"
    // pattern — no effect needed.
    const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);
    if (urlSearch !== prevUrlSearch) {
        setPrevUrlSearch(urlSearch);

        if (urlSearch !== searchInput.trim()) {
            setSearchInput(urlSearch);
        }
    }

    const [prevUrlMinPrice, setPrevUrlMinPrice] = useState(urlMinPrice);
    if (urlMinPrice !== prevUrlMinPrice) {
        setPrevUrlMinPrice(urlMinPrice);

        if (urlMinPrice !== minPriceInput.trim()) {
            setMinPriceInput(urlMinPrice);
        }
    }

    const [prevUrlMaxPrice, setPrevUrlMaxPrice] = useState(urlMaxPrice);
    if (urlMaxPrice !== prevUrlMaxPrice) {
        setPrevUrlMaxPrice(urlMaxPrice);

        if (urlMaxPrice !== maxPriceInput.trim()) {
            setMaxPriceInput(urlMaxPrice);
        }
    }

    // Debounced search — pushes the keyword into the URL after typing pauses.
    useEffect(() => {
        if (searchInput.trim() === urlSearch) return;

        const timeout = setTimeout(() => {
            updateParams({ search: searchInput.trim() });
        }, 400);

        return () => clearTimeout(timeout);
    }, [searchInput, urlSearch, updateParams]);

    const applyPriceFilter = () => {
        const normalize = (value: string) => {
            if (value.trim() === "") return "";

            const parsed = Number(value);

            return Number.isFinite(parsed) && parsed >= 0
                ? String(parsed)
                : "";
        };

        const minPrice = normalize(minPriceInput);
        const maxPrice = normalize(maxPriceInput);

        if (minPrice === urlMinPrice && maxPrice === urlMaxPrice) return;

        updateParams({ minPrice, maxPrice });
    };

    const handlePageChange = (page: number) => {
        updateParams({ page: String(page) }, { resetPage: false });
    };

    const clearFilters = () => {
        setSearchInput("");
        setMinPriceInput("");
        setMaxPriceInput("");
        router.replace(pathname, { scroll: false });
    };

    /* -------------------------------- Helpers -------------------------------- */

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(price);

    const pageSize = pagination.pageSize || PAGE_SIZE;
    const totalProducts = pagination.totalProducts;
    const currentPage = pagination.currentPage;
    const rangeStart = totalProducts === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const rangeEnd = Math.min(currentPage * pageSize, totalProducts);

    return (
        <main className="min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Hero Section */}
            <section className="relative overflow-hidden px-5 pb-14 pt-16 sm:px-8 lg:pt-20">

                {/* Background Decorations */}
                <motion.div
                    animate={{
                        scale: [1, 1.35, 1],
                        x: [0, 45, 0],
                        y: [0, 25, 0],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#E8CFF0]/50 blur-3xl"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.4, 1],
                        x: [0, -40, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#D9A94A]/15 blur-3xl"
                />

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute right-24 top-48 hidden h-24 w-24 rounded-full border border-[#8F51EA]/20 lg:block"
                />

                <motion.div
                    animate={{
                        rotate: [45, 135, 45],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute left-20 top-56 hidden h-16 w-16 rounded-2xl border border-[#E8CFF0] lg:block"
                />

                {/* Floating Icons */}
                <motion.div
                    {...heroIconAnimation}
                    className="pointer-events-none absolute left-[8%] top-28 hidden text-[#8F51EA] lg:block"
                >
                    <Sparkles size={34} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -15, 15, 0],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute right-[10%] top-36 hidden text-[#D9A94A] lg:block"
                >
                    <ShoppingBag size={32} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, -18, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute bottom-12 right-[18%] hidden text-[#BE3984]/70 lg:block"
                >
                    <Gem size={27} />
                </motion.div>

                <div className="relative mx-auto max-w-7xl text-center">

                    <motion.span
                        initial={{ opacity: 0, y: -40, scale: 0.7 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#59349A] shadow-sm"
                    >
                        <Package size={14} className="text-[#D9A94A]" />
                        PIXELMART MARKETPLACE
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 80, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                            duration: 1,
                            delay: 0.2,
                            ease: "easeOut",
                        }}
                        className="mt-6 text-3xl font-extrabold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl"
                    >
                        Explore Digital{" "}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                            className="inline-block text-[#D9A94A]"
                        >
                            Products
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77718B] sm:text-base"
                    >
                        Discover creative digital products made by talented
                        creators. Find the perfect resources for your next idea.
                    </motion.p>

                    {/* Search — driven by the `search` URL param */}
                    <motion.form
                        initial={{ opacity: 0, y: 60, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.6 }}
                        whileHover={{ y: -5, scale: 1.015 }}
                        onSubmit={(event) => {
                            event.preventDefault();
                            updateParams({ search: searchInput.trim() });
                        }}
                        className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-full border border-[#E8CFF0] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(64,16,71,0.07)] transition-all duration-300 focus-within:border-[#8F51EA] focus-within:shadow-[0_18px_45px_rgba(64,16,71,0.12)]"
                    >
                        <Search
                            className="shrink-0 text-[#8F51EA]"
                            size={20}
                        />

                        <input
                            type="text"
                            value={searchInput}
                            onChange={(event) =>
                                setSearchInput(event.target.value)
                            }
                            placeholder="Search products, templates, UI kits..."
                            aria-label="Search products"
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#A18BA5]"
                        />

                        <AnimatePresence mode="wait">
                            {searchInput ? (
                                <motion.button
                                    key="clear"
                                    initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    type="button"
                                    onClick={() => setSearchInput("")}
                                    aria-label="Clear search"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDF5F3] text-[#59349A] transition-all duration-300 hover:bg-[#E8CFF0]"
                                >
                                    <X size={17} />
                                </motion.button>
                            ) : (
                                <motion.button
                                    key="search"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    type="submit"
                                    className="shrink-0 rounded-full bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                >
                                    Search
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.form>

                    {/* Category Chips — sourced from the categories endpoint */}
                    {categories.length > 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-2.5"
                        >
                            {categories.map((category, index) => (
                                <motion.button
                                    key={category}
                                    type="button"
                                    initial={{ opacity: 0, y: 30, scale: 0.7 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.9 + index * 0.08,
                                    }}
                                    whileHover={{
                                        y: -5,
                                        scale: 1.08,
                                    }}
                                    whileTap={{ scale: 0.92 }}
                                    onClick={() =>
                                        updateParams({
                                            category:
                                                category === "All"
                                                    ? ""
                                                    : category,
                                        })
                                    }
                                    aria-pressed={urlCategory === category}
                                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${urlCategory === category
                                        ? "border-[#401047] bg-[#401047] text-white shadow-md"
                                        : "border-[#E8CFF0] bg-white text-[#59349A] hover:border-[#8F51EA] hover:shadow-sm"
                                        }`}
                                >
                                    {category}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </div>
            </section>

            {/* AI Recommendations */}
            <div className="px-5 pb-10 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <AiRecommendations />
                </div>
            </div>

            {/* Products Section */}
            <section className="px-5 pb-24 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                    >
                        <div>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                                {urlCategory === "All"
                                    ? "All Products"
                                    : urlCategory}
                                <motion.span
                                    animate={{ width: [40, 70, 40] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                    }}
                                    className="h-1 rounded-full bg-[#D9A94A]"
                                />
                            </h2>

                            <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                                <Package size={13} className="text-[#8F51EA]" />
                                {loading
                                    ? "Searching products..."
                                    : `${totalProducts} products found`}
                            </p>
                        </div>

                        {/* Sort */}
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                Sort by
                            </span>

                            <motion.div
                                whileHover={{ y: -4, scale: 1.03 }}
                                className="flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2.5 shadow-sm transition-all duration-300 focus-within:border-[#8F51EA]"
                            >
                                <ArrowUpDown
                                    size={16}
                                    className="text-[#8F51EA]"
                                />

                                <select
                                    value={sortValue}
                                    aria-label="Sort products"
                                    onChange={(event) =>
                                        updateParams({
                                            sort:
                                                event.target.value ===
                                                DEFAULT_SORT
                                                    ? ""
                                                    : event.target.value,
                                        })
                                    }
                                    className="cursor-pointer bg-transparent text-sm font-semibold text-[#401047] outline-none"
                                >
                                    {SORT_OPTIONS.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </motion.div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">

                        {/* Sidebar Filters */}
                        <motion.aside
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.9 }}
                            className="h-fit rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm lg:sticky lg:top-28"
                        >
                            <div className="mb-5 flex items-center gap-2.5">
                                <motion.div
                                    animate={{ rotate: [0, 15, -15, 0] }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                    }}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]"
                                >
                                    <SlidersHorizontal size={17} />
                                </motion.div>

                                <h3 className="font-bold text-[#401047]">
                                    Filters
                                </h3>
                            </div>

                            {/* Categories */}
                            <div>
                                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                    Categories
                                </h4>

                                <div className="space-y-1.5">
                                    {categories.map((category, index) => {
                                        const isActive =
                                            urlCategory === category;

                                        return (
                                            <motion.button
                                                key={category}
                                                type="button"
                                                initial={{ opacity: 0, x: -25 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.4,
                                                    delay: index * 0.06,
                                                }}
                                                whileHover={{ x: 6 }}
                                                whileTap={{ scale: 0.97 }}
                                                onClick={() =>
                                                    updateParams({
                                                        category:
                                                            category === "All"
                                                                ? ""
                                                                : category,
                                                    })
                                                }
                                                aria-pressed={isActive}
                                                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${isActive
                                                    ? "bg-[#401047] font-semibold text-white shadow-md"
                                                    : "font-medium text-[#62566F] hover:bg-[#FDF5F3] hover:text-[#401047]"
                                                    }`}
                                            >
                                                <span className="flex min-w-0 items-center gap-2.5">
                                                    <span
                                                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${isActive
                                                            ? "bg-[#D9A94A]"
                                                            : "bg-[#E8CFF0]"
                                                            }`}
                                                    />
                                                    <span className="truncate">
                                                        {category}
                                                    </span>
                                                </span>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="mt-6 border-t border-[#F0E7F2] pt-5">
                                <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                    <DollarSign size={13} className="text-[#8F51EA]" />
                                    Price Range
                                </h4>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        min={0}
                                        inputMode="decimal"
                                        value={minPriceInput}
                                        onChange={(event) =>
                                            setMinPriceInput(event.target.value)
                                        }
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter") {
                                                applyPriceFilter();
                                            }
                                        }}
                                        onBlur={applyPriceFilter}
                                        placeholder="Min"
                                        aria-label="Minimum price"
                                        className="w-full min-w-0 rounded-xl border border-[#E8CFF0] bg-white px-3 py-2.5 text-sm text-[#401047] outline-none transition-all duration-300 placeholder:text-[#A18BA5] focus:border-[#8F51EA]"
                                    />

                                    <span className="text-sm text-[#A18BA5]">
                                        –
                                    </span>

                                    <input
                                        type="number"
                                        min={0}
                                        inputMode="decimal"
                                        value={maxPriceInput}
                                        onChange={(event) =>
                                            setMaxPriceInput(event.target.value)
                                        }
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter") {
                                                applyPriceFilter();
                                            }
                                        }}
                                        onBlur={applyPriceFilter}
                                        placeholder="Max"
                                        aria-label="Maximum price"
                                        className="w-full min-w-0 rounded-xl border border-[#E8CFF0] bg-white px-3 py-2.5 text-sm text-[#401047] outline-none transition-all duration-300 placeholder:text-[#A18BA5] focus:border-[#8F51EA]"
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    type="button"
                                    onClick={applyPriceFilter}
                                    className="mt-3 w-full rounded-xl bg-[#401047] py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A]"
                                >
                                    Apply Price
                                </motion.button>
                            </div>

                            {/* Minimum Rating */}
                            <div className="mt-6 border-t border-[#F0E7F2] pt-5">
                                <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                    <Star size={13} className="text-[#D9A94A]" />
                                    Rating
                                </h4>

                                <select
                                    value={ratingValue}
                                    aria-label="Minimum rating"
                                    onChange={(event) =>
                                        updateParams({
                                            rating: event.target.value,
                                        })
                                    }
                                    className="w-full cursor-pointer rounded-xl border border-[#E8CFF0] bg-white px-3 py-2.5 text-sm font-medium text-[#401047] outline-none transition-all duration-300 focus:border-[#8F51EA]"
                                >
                                    {RATING_OPTIONS.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* File Type */}
                            <div className="mt-6 border-t border-[#F0E7F2] pt-5">
                                <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                    <FileText size={13} className="text-[#BE3984]" />
                                    File Type
                                </h4>

                                <select
                                    value={fileTypeValue}
                                    aria-label="File type"
                                    onChange={(event) =>
                                        updateParams({
                                            fileType: event.target.value,
                                        })
                                    }
                                    className="w-full cursor-pointer rounded-xl border border-[#E8CFF0] bg-white px-3 py-2.5 text-sm font-medium text-[#401047] outline-none transition-all duration-300 focus:border-[#8F51EA]"
                                >
                                    <option value="">Any File Type</option>
                                    {FILE_TYPE_OPTIONS.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mt-6 border-t border-[#F0E7F2] pt-5">
                                <motion.button
                                    whileHover={{ scale: 1.04, y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    type="button"
                                    onClick={clearFilters}
                                    className="w-full rounded-xl border border-[#E8CFF0] py-2.5 text-sm font-semibold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                                >
                                    Clear Filters
                                </motion.button>
                            </div>
                        </motion.aside>

                        {/* Product Grid */}
                        <div>
                            {loading ? (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {Array.from({ length: 6 }).map((_, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 40 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white"
                                        >
                                            <div className="aspect-[4/3] animate-pulse bg-[#F3E9F6]" />

                                            <div className="space-y-3 p-5">
                                                <div className="h-3 w-1/3 rounded bg-[#E8CFF0]" />
                                                <div className="h-5 w-3/4 rounded bg-[#E8CFF0]" />
                                                <div className="h-4 w-1/2 rounded bg-[#E8CFF0]" />
                                                <div className="h-9 w-full rounded bg-[#E8CFF0]" />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : error ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.85, y: 40 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white p-10 text-center"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8E5EF] text-[#BE3984]">
                                        <Package size={27} />
                                    </div>

                                    <p className="mt-5 font-bold text-[#401047]">
                                        {error}
                                    </p>

                                    <p className="mt-2 text-sm text-[#77718B]">
                                        Check your connection and try once more.
                                    </p>

                                    <button
                                        onClick={() =>
                                            setRetryKey((key) => key + 1)
                                        }
                                        className="mt-5 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                    >
                                        Try Again
                                    </button>
                                </motion.div>
                            ) : products.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white p-10 text-center"
                                >
                                    <motion.div
                                        animate={{
                                            y: [0, -12, 0],
                                            rotate: [0, 10, -10, 0],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]"
                                    >
                                        <Search size={30} />
                                    </motion.div>

                                    <h3 className="mt-5 text-xl font-bold text-[#401047]">
                                        No Products Found
                                    </h3>

                                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                                        Try changing your search or pick a
                                        different category to see more results.
                                    </p>

                                    <motion.button
                                        whileHover={{ scale: 1.05, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={clearFilters}
                                        className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                    >
                                        Clear Filters
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <>
                                    <motion.div
                                        key={`${urlCategory}-${urlSearch}-${sortValue}-${urlPage}`}
                                        initial="hidden"
                                        animate="visible"
                                        variants={{
                                            hidden: {},
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.12,
                                                },
                                            },
                                        }}
                                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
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
                                                    key={product._id}
                                                    variants={cardVariants}
                                                    whileHover={{
                                                        y: -14,
                                                        scale: 1.025,
                                                        transition: { duration: 0.3 },
                                                    }}
                                                    className="group overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl"
                                                >
                                                    {/* Product Image */}
                                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FDF5F3]">
                                                        {product.thumbnail ? (
                                                            <motion.div
                                                                className="absolute inset-0"
                                                                whileHover={{ scale: 1.13 }}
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
                                                                    animate={{
                                                                        y: [0, -10, 0],
                                                                        rotate: [0, 8, -8, 0],
                                                                    }}
                                                                    transition={{
                                                                        duration: 3,
                                                                        repeat: Infinity,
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

                                                        {/* Hover Overlay */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-[#401047]/60 via-[#401047]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                                        <span className="absolute left-3 top-3 rounded-full border border-[#E8CFF0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm backdrop-blur-sm">
                                                            {product.category}
                                                        </span>

                                                        {discount > 0 && (
                                                            <motion.span
                                                                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                                                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                                                transition={{ duration: 0.6, type: "spring" }}
                                                                className="absolute right-3 top-3 rounded-full bg-[#D9A94A] px-3 py-1.5 text-xs font-extrabold text-[#401047] shadow-sm"
                                                            >
                                                                {discount}% OFF
                                                            </motion.span>
                                                        )}

                                                        <motion.div
                                                            whileHover={{ scale: 1.2, rotate: 15 }}
                                                            className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#401047] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                                                        >
                                                            <ArrowUpRight size={20} />
                                                        </motion.div>
                                                    </div>

                                                    {/* Product Information */}
                                                    <div className="p-5">
                                                        <div className="flex items-center justify-between gap-3">
                                                            <span className="flex min-w-0 items-center gap-2">
                                                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8CFF0] text-[11px] font-bold text-[#59349A]">
                                                                    {(product.sellerName || "P")
                                                                        .charAt(0)
                                                                        .toUpperCase()}
                                                                </span>

                                                                <span className="truncate text-xs font-medium text-[#77718B]">
                                                                    {product.sellerName || "PixelMart Creator"}
                                                                </span>
                                                            </span>

                                                            <motion.span
                                                                whileHover={{ scale: 1.12, y: -3 }}
                                                                className="flex shrink-0 items-center gap-1 rounded-full bg-[#FDF5F3] px-2.5 py-1 text-xs font-bold text-[#401047]"
                                                            >
                                                                <Star
                                                                    size={12}
                                                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                                                />
                                                                {product.averageRating?.toFixed(1) ?? "New"}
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
                                                                            {formatPrice(product.discountPrice)}
                                                                        </span>

                                                                        <span className="text-xs text-[#A18BA5] line-through">
                                                                            {formatPrice(product.price)}
                                                                        </span>
                                                                    </>
                                                                ) : (
                                                                    <span className="text-xl font-extrabold text-[#401047]">
                                                                        {formatPrice(product.price)}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <motion.div
                                                                whileHover={{ scale: 1.06, y: -3 }}
                                                                whileTap={{ scale: 0.95 }}
                                                            >
                                                                <Link
                                                                    href={`/products/${product._id}`}
                                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A]"
                                                                >
                                                                    View Details
                                                                    <ArrowUpRight size={15} />
                                                                </Link>
                                                            </motion.div>
                                                        </div>
                                                    </div>
                                                </motion.article>
                                            );
                                        })}
                                    </motion.div>

                                    {/* Results count + Pagination */}
                                    <div className="mt-9 space-y-4">
                                        <p className="text-center text-sm text-[#77718B]">
                                            Showing{" "}
                                            <span className="font-bold text-[#401047]">
                                                {rangeStart}
                                            </span>
                                            {" – "}
                                            <span className="font-bold text-[#401047]">
                                                {rangeEnd}
                                            </span>{" "}
                                            of{" "}
                                            <span className="font-bold text-[#401047]">
                                                {totalProducts}
                                            </span>{" "}
                                            products
                                        </p>

                                        <Pagination
                                            page={currentPage}
                                            totalPages={pagination.totalPages}
                                            onPageChange={handlePageChange}
                                            disabled={loading}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

/* --------------------------- Suspense Fallback ---------------------------- */

const ProductsFallback = () => (
    <main className="min-h-screen bg-[#FDF5F3]">
        <section className="px-5 pb-24 pt-20 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto h-9 w-72 max-w-full animate-pulse rounded-xl bg-[#E8CFF0]" />
                <div className="mx-auto mt-4 h-4 w-52 max-w-full animate-pulse rounded-full bg-[#E8CFF0]" />

                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
                    <div className="h-96 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white" />

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-72 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    </main>
);

/* --------------------------------- Page ---------------------------------- */

export default function ProductsPage() {
    return (
        <Suspense fallback={<ProductsFallback />}>
            <ExploreProducts />
        </Suspense>
    );
}
