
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
    LoaderCircle,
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

    return (
        <main className="min-h-screen bg-[#FDF5F3]">
            {/* Hero Section */}
            <section className="relative overflow-hidden px-5 pb-12 pt-16 sm:px-8 lg:pt-20">
                <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#E8CFF0]/40 blur-3xl" />
                <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#8F51EA]/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#8F51EA]/20 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#59349A] shadow-sm">
                        <Package size={14} />
                        PIXELMART MARKETPLACE
                    </span>

                    <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Explore Digital Products
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#62566F] sm:text-base">
                        Discover creative digital products made by talented
                        creators. Find the perfect resources for your next idea.
                    </p>

                    {/* Search */}
                    <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-[#8F51EA]/20 bg-white p-2 shadow-sm transition focus-within:border-[#8F51EA]">
                        <Search
                            className="ml-3 shrink-0 text-[#62566F]"
                            size={21}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#401047] outline-none placeholder:text-[#8C8495]"
                        />

                        <button
                            type="button"
                            className="rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F51EA]"
                        >
                            Search
                        </button>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="px-5 pb-20 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    {/* Section Heading */}
                    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-[#401047]">
                                All Products
                            </h2>

                            <p className="mt-1 text-sm text-[#62566F]">
                                {filteredProducts.length} products found
                            </p>
                        </div>

                        {/* Sort */}
                        <div className="flex items-center gap-2 rounded-xl border border-[#8F51EA]/20 bg-white px-4 py-3">
                            <ArrowUpDown
                                size={17}
                                className="text-[#62566F]"
                            />

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-transparent text-sm font-medium text-[#401047] outline-none"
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

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[230px_1fr]">
                        {/* Sidebar Filters */}
                        <aside className="h-fit rounded-2xl border border-[#8F51EA]/15 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center gap-2">
                                <SlidersHorizontal
                                    size={19}
                                    className="text-[#59349A]"
                                />

                                <h3 className="font-bold text-[#401047]">
                                    Filters
                                </h3>
                            </div>

                            <div>
                                <h4 className="mb-3 text-sm font-semibold text-[#401047]">
                                    Categories
                                </h4>

                                <div className="space-y-3">
                                    {categories.map((category) => (
                                        <label
                                            key={category}
                                            className="flex cursor-pointer items-center gap-3 text-sm text-[#62566F]"
                                        >
                                            <input
                                                type="radio"
                                                name="category"
                                                checked={
                                                    selectedCategory === category
                                                }
                                                onChange={() =>
                                                    setSelectedCategory(category)
                                                }
                                                className="h-4 w-4 accent-[#59349A]"
                                            />

                                            {category}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 border-t border-[#8F51EA]/15 pt-5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setSelectedCategory("All");
                                        setSortBy("newest");
                                    }}
                                    className="w-full rounded-xl border border-[#8F51EA]/30 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#FDF5F3]"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </aside>

                        {/* Product Grid */}
                        <div>
                            {loading ? (
                                <div className="flex min-h-72 flex-col items-center justify-center gap-3">
                                    <LoaderCircle
                                        size={34}
                                        className="animate-spin text-[#59349A]"
                                    />

                                    <p className="text-sm text-[#62566F]">
                                        Loading products...
                                    </p>
                                </div>
                            ) : error ? (
                                <div className="rounded-2xl border border-[#8F51EA]/20 bg-white p-10 text-center">
                                    <p className="font-semibold text-[#401047]">
                                        {error}
                                    </p>

                                    <button
                                        onClick={() =>
                                            window.location.reload()
                                        }
                                        className="mt-4 rounded-xl bg-[#59349A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8F51EA]"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            ) : filteredProducts.length === 0 ? (
                                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#8F51EA]/20 bg-white p-8 text-center">
                                    <Package
                                        size={42}
                                        className="text-[#8F51EA]"
                                    />

                                    <h3 className="mt-4 text-lg font-bold text-[#401047]">
                                        No Products Found
                                    </h3>

                                    <p className="mt-2 text-sm text-[#62566F]">
                                        Try changing your search or category
                                        filter.
                                    </p>

                                    <button
                                        onClick={() => {
                                            setSearch("");
                                            setSelectedCategory("All");
                                        }}
                                        className="mt-5 rounded-xl bg-[#59349A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8F51EA]"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {filteredProducts.map((product) => (
                                        <article
                                            key={product._id}
                                            className="group overflow-hidden rounded-2xl border border-[#8F51EA]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
                                                        <Package
                                                            size={45}
                                                            className="text-[#8F51EA]/50"
                                                        />
                                                    </div>
                                                )}

                                                <span className="absolute left-3 top-3 rounded-full border border-[#8F51EA]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                                                    {product.category}
                                                </span>
                                            </div>

                                            {/* Product Information */}
                                            <div className="p-5">
                                                <h3 className="line-clamp-1 text-lg font-bold text-[#401047] transition-colors group-hover:text-[#8F51EA]">
                                                    {product.name}
                                                </h3>

                                                <p className="mt-2 text-xs text-[#62566F]">
                                                    By{" "}
                                                    {product.sellerName ||
                                                        "PixelMart Creator"}
                                                </p>

                                                <div className="mt-4 flex items-center justify-between">
                                                    <div>
                                                        {product.discountPrice !=
                                                            null ? (
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-lg font-bold text-[#401047]">
                                                                    {formatPrice(
                                                                        product.discountPrice
                                                                    )}
                                                                </span>

                                                                <span className="text-xs text-[#8C8495] line-through">
                                                                    {formatPrice(
                                                                        product.price
                                                                    )}
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-lg font-bold text-[#401047]">
                                                                {formatPrice(
                                                                    product.price
                                                                )}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-1 text-sm font-semibold text-[#62566F]">
                                                        <Star
                                                            size={15}
                                                            className="fill-[#D9A94A] text-[#D9A94A]"
                                                        />

                                                        {product.averageRating?.toFixed(
                                                            1
                                                        ) ?? "New"}
                                                    </div>
                                                </div>

                                                <Link
                                                    href={`/products/${product._id}`}
                                                    className="mt-5 block w-full rounded-xl bg-[#59349A] py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#8F51EA]"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </article>
                                    ))}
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
