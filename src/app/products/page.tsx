
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Search,
    SlidersHorizontal,
    Star,
    Package,
    ArrowUpDown,
    ArrowUpRight,
    X,
} from "lucide-react";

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

interface ProductsApiResponse {
    success: boolean;
    products: Product[];
}

const ProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/products?status=approved`
                );

                if (!response.ok) {
                    throw new Error("Failed to load products.");
                }

                const result: ProductsApiResponse = await response.json();

                // The API returns products in result.products, not result.data.
                if (result.success && Array.isArray(result.products)) {
                    setProducts(result.products);
                } else {
                    throw new Error("Invalid products response.");
                }
            } catch (err) {
                console.error("Products fetch error:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(products.map((product) => product.category)),
        ];
    }, [products]);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (search.trim()) {
            result = result.filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (selectedCategory !== "All") {
            result = result.filter(
                (product) => product.category === selectedCategory
            );
        }

        if (sortBy === "price-low") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-high") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "rating") {
            result.sort(
                (a, b) =>
                    (b.averageRating ?? 0) - (a.averageRating ?? 0)
            );
        }

        return result;
    }, [products, search, selectedCategory, sortBy]);

    const formatPrice = (price: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(price);

    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("All");
        setSortBy("newest");
    };

    return (
        <main className="min-h-screen bg-[#FDF5F3]">

            {/* Hero Section */}
            <section className="relative overflow-hidden px-5 pb-14 pt-16 sm:px-8 lg:pt-20">

                {/* Decoration */}
                <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#E8CFF0]/50 blur-3xl" />
                <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#D9A94A]/15 blur-3xl" />
                <div className="pointer-events-none absolute right-24 top-48 hidden h-24 w-24 rounded-full border border-[#8F51EA]/20 lg:block" />
                <div className="pointer-events-none absolute left-20 top-56 hidden h-16 w-16 rotate-45 rounded-2xl border border-[#E8CFF0] lg:block" />

                <div className="relative mx-auto max-w-7xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#59349A] shadow-sm">
                        <Package size={14} className="text-[#BE3984]" />
                        PIXELMART MARKETPLACE
                    </span>

                    <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Explore Digital{" "}
                        <span className="text-[#D9A94A]">Products</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77718B] sm:text-base">
                        Discover creative digital products made by talented
                        creators. Find the perfect resources for your next idea.
                    </p>

                    {/* Search */}
                    <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-full border border-[#E8CFF0] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(64,16,71,0.07)] transition-all duration-300 focus-within:border-[#8F51EA] focus-within:shadow-[0_18px_45px_rgba(64,16,71,0.12)]">
                        <Search
                            className="shrink-0 text-[#8F51EA]"
                            size={20}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products, templates, UI kits..."
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#A18BA5]"
                        />

                        {search ? (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDF5F3] text-[#59349A] transition-all duration-300 hover:bg-[#E8CFF0]"
                            >
                                <X size={17} />
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="shrink-0 rounded-full bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                            >
                                Search
                            </button>
                        )}
                    </div>

                    {/* Category chips */}
                    {categories.length > 1 && (
                        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    aria-pressed={selectedCategory === category}
                                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                                        selectedCategory === category
                                            ? "border-[#401047] bg-[#401047] text-white shadow-md"
                                            : "border-[#E8CFF0] bg-white text-[#59349A] hover:-translate-y-0.5 hover:border-[#8F51EA] hover:shadow-sm"
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Products Section */}
            <section className="px-5 pb-24 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                                All Products
                                <span className="h-1 w-10 rounded-full bg-[#D9A94A]" />
                            </h2>

                            <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                                <Package size={13} className="text-[#8F51EA]" />
                                {filteredProducts.length} products found
                            </p>
                        </div>

                        {/* Sort */}
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                Sort by
                            </span>

                            <div className="flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2.5 shadow-sm transition-all duration-300 focus-within:border-[#8F51EA]">
                                <ArrowUpDown
                                    size={16}
                                    className="text-[#8F51EA]"
                                />

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="cursor-pointer bg-transparent text-sm font-semibold text-[#401047] outline-none"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="price-low">
                                        Price: Low to High
                                    </option>
                                    <option value="price-high">
                                        Price: High to Low
                                    </option>
                                    <option value="rating">Top Rated</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">

                        {/* Sidebar Filters */}
                        <aside className="h-fit rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm lg:sticky lg:top-28">
                            <div className="mb-5 flex items-center gap-2.5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                    <SlidersHorizontal size={17} />
                                </div>

                                <h3 className="font-bold text-[#401047]">
                                    Filters
                                </h3>
                            </div>

                            <div>
                                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                    Categories
                                </h4>

                                <div className="space-y-1.5">
                                    {categories.map((category) => {
                                        const isActive =
                                            selectedCategory === category;

                                        const count =
                                            category === "All"
                                                ? products.length
                                                : products.filter(
                                                      (product) =>
                                                          product.category ===
                                                          category
                                                  ).length;

                                        return (
                                            <button
                                                key={category}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedCategory(category)
                                                }
                                                aria-pressed={isActive}
                                                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                                                    isActive
                                                        ? "bg-[#401047] font-semibold text-white shadow-md"
                                                        : "font-medium text-[#62566F] hover:bg-[#FDF5F3] hover:text-[#401047]"
                                                }`}
                                            >
                                                <span className="flex min-w-0 items-center gap-2.5">
                                                    <span
                                                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                                            isActive
                                                                ? "bg-[#D9A94A]"
                                                                : "bg-[#E8CFF0]"
                                                        }`}
                                                    />
                                                    <span className="truncate">
                                                        {category}
                                                    </span>
                                                </span>

                                                <span
                                                    className={`text-xs ${
                                                        isActive
                                                            ? "text-white/70"
                                                            : "text-[#A18BA5]"
                                                    }`}
                                                >
                                                    {count}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="mt-6 border-t border-[#F0E7F2] pt-5">
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="w-full rounded-xl border border-[#E8CFF0] py-2.5 text-sm font-semibold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </aside>

                        {/* Product Grid */}
                        <div>
                            {loading ? (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {Array.from({ length: 6 }).map(
                                        (_, index) => (
                                            <div
                                                key={index}
                                                className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white"
                                            >
                                                <div className="aspect-[4/3] animate-pulse bg-[#F3E9F6]" />

                                                <div className="space-y-3 p-5">
                                                    <div className="h-3 w-1/3 rounded bg-[#E8CFF0]" />
                                                    <div className="h-5 w-3/4 rounded bg-[#E8CFF0]" />
                                                    <div className="h-4 w-1/2 rounded bg-[#E8CFF0]" />
                                                    <div className="h-9 w-full rounded bg-[#E8CFF0]" />
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            ) : error ? (
                                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white p-10 text-center">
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
                                            window.location.reload()
                                        }
                                        className="mt-5 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            ) : filteredProducts.length === 0 ? (
                                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white p-10 text-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                                        <Search size={30} />
                                    </div>

                                    <h3 className="mt-5 text-xl font-bold text-[#401047]">
                                        No Products Found
                                    </h3>

                                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                                        Try changing your search or pick a
                                        different category to see more results.
                                    </p>

                                    <button
                                        onClick={clearFilters}
                                        className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {filteredProducts.map((product) => {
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
                                            <article
                                                key={product._id}
                                                className="group overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA] hover:shadow-xl"
                                            >
                                                {/* Product Image */}
                                                <div className="relative aspect-[4/3] overflow-hidden bg-[#FDF5F3]">
                                                    {product.thumbnail ? (
                                                        <Image
                                                            src={product.thumbnail}
                                                            alt={product.name}
                                                            fill
                                                            unoptimized
                                                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center">
                                                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0]">
                                                                <Package
                                                                    size={30}
                                                                    className="text-[#59349A]"
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Hover overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#401047]/60 via-[#401047]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                                    <span className="absolute left-3 top-3 rounded-full border border-[#E8CFF0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm backdrop-blur-sm">
                                                        {product.category}
                                                    </span>

                                                    {discount > 0 && (
                                                        <span className="absolute right-3 top-3 rounded-full bg-[#D9A94A] px-3 py-1.5 text-xs font-extrabold text-[#401047] shadow-sm">
                                                            {discount}% OFF
                                                        </span>
                                                    )}

                                                    <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#401047] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                        <ArrowUpRight size={20} />
                                                    </div>
                                                </div>

                                                {/* Product Information */}
                                                <div className="p-5">
                                                    <div className="flex items-center justify-between gap-3">
                                                        <span className="flex min-w-0 items-center gap-2">
                                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8CFF0] text-[11px] font-bold text-[#59349A]">
                                                                {(
                                                                    product.sellerName ||
                                                                    "P"
                                                                )
                                                                    .charAt(0)
                                                                    .toUpperCase()}
                                                            </span>

                                                            <span className="truncate text-xs font-medium text-[#77718B]">
                                                                {product.sellerName ||
                                                                    "PixelMart Creator"}
                                                            </span>
                                                        </span>

                                                        <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#FDF5F3] px-2.5 py-1 text-xs font-bold text-[#401047]">
                                                            <Star
                                                                size={12}
                                                                className="fill-[#D9A94A] text-[#D9A94A]"
                                                            />
                                                            {product.averageRating?.toFixed(
                                                                1
                                                            ) ?? "New"}
                                                        </span>
                                                    </div>

                                                    <h3 className="mt-3 line-clamp-1 text-lg font-bold text-[#401047] transition-colors group-hover:text-[#8F51EA]">
                                                        {product.name}
                                                    </h3>

                                                    <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#F0E7F2] pt-4">
                                                        <div className="flex flex-col">
                                                            {product.discountPrice !=
                                                            null ? (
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

                                                        <Link
                                                            href={`/products/${product._id}`}
                                                            className="rounded-lg bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#59349A]"
                                                        >
                                                            View Details
                                                        </Link>
                                                    </div>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductsPage;
