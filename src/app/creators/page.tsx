
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Users,
    Package,
    Search,
    X,
    Store,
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
                    setCreators(result.creators);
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
        creator.name.toLowerCase().includes(search.toLowerCase())
    );

    const totalProducts = creators.reduce(
        (sum, creator) => sum + (creator.publishedProducts || 0),
        0
    );

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Decoration */}
            <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8CFF0]/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#D9A94A]/12 blur-3xl" />
            <div className="pointer-events-none absolute right-44 top-72 hidden h-24 w-24 rounded-full border border-[#8F51EA]/20 lg:block" />
            <div className="pointer-events-none absolute left-36 top-96 hidden h-16 w-16 rotate-45 rounded-2xl border border-[#E8CFF0] lg:block" />

            {/* Page Header */}
            <section className="relative px-5 pt-20 pb-12 text-center md:pt-28">
                <div className="mx-auto max-w-3xl">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm">
                        <Users size={16} className="text-[#BE3984]" />
                        Our Creative Community
                    </span>

                    <h1 className="text-4xl font-extrabold tracking-tight text-[#401047] md:text-5xl">
                        Explore Our{" "}
                        <span className="text-[#D9A94A]">Creators</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#77718B] md:text-lg">
                        Meet talented creators sharing their digital products,
                        creative resources, and inspiration with the PixelMart
                        community.
                    </p>

                    {/* Search */}
                    <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full border border-[#E8CFF0] bg-white p-2 pl-5 shadow-[0_12px_35px_rgba(64,16,71,0.07)] transition-all duration-300 focus-within:border-[#8F51EA] focus-within:shadow-[0_18px_45px_rgba(64,16,71,0.12)]">
                        <Search size={20} className="shrink-0 text-[#8F51EA]" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search creators by name..."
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
                </div>
            </section>

            {/* Discover Creators */}
            <section className="relative mx-auto max-w-7xl px-5 pb-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="flex items-center gap-3 text-xl font-bold text-[#401047]">
                            Discover Creators
                            <span className="h-1 w-10 rounded-full bg-[#D9A94A]" />
                        </h2>

                        <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                            <Users size={13} className="text-[#8F51EA]" />
                            {search.trim()
                                ? `${filteredCreators.length} of ${creators.length} creators`
                                : `${creators.length} creators in our community`}
                        </p>
                    </div>

                    <p className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                        <Package size={13} className="text-[#D9A94A]" />
                        {totalProducts} published products
                    </p>
                </div>
            </section>

            {/* Creator Cards */}
            <section className="relative mx-auto max-w-7xl px-5 pb-24">
                {loading ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7"
                            >
                                <div className="mx-auto mb-5 h-24 w-24 animate-pulse rounded-full bg-[#F1E8F4]" />
                                <div className="mx-auto mb-3 h-5 w-40 animate-pulse rounded bg-[#F1E8F4]" />
                                <div className="mx-auto h-4 w-28 animate-pulse rounded bg-[#F1E8F4]" />
                                <div className="mx-auto mt-4 h-8 w-40 animate-pulse rounded-full bg-[#F1E8F4]" />
                                <div className="mt-7 h-11 animate-pulse rounded-xl bg-[#F1E8F4]" />
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8E5EF] text-[#BE3984]">
                            <Users size={27} />
                        </div>

                        <p className="mt-5 font-bold text-[#401047]">{error}</p>

                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="mt-5 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredCreators.length === 0 ? (
                    <div className="flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                            <Search size={30} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#401047]">
                            No creators found
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                            Try searching with a different creator name.
                        </p>

                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Clear Search
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredCreators.map((creator) => (
                            <article
                                key={creator.sellerId}
                                className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA] hover:shadow-xl"
                            >
                                {/* Decorative band */}
                                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#E8CFF0]/70 to-transparent" />

                                {/* Creator Image */}
                                <div className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-[#E8CFF0] shadow-md transition-transform duration-300 group-hover:scale-105">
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
                                </div>

                                <h3 className="relative text-xl font-bold text-[#401047]">
                                    {creator.name}
                                </h3>

                                <p className="relative mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                    PixelMart Creator
                                </p>

                                <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-[#FDF5F3] px-4 py-2 text-sm font-medium text-[#59349A]">
                                    <Package
                                        size={16}
                                        className="text-[#D9A94A]"
                                    />
                                    {creator.publishedProducts} Published{" "}
                                    {creator.publishedProducts === 1
                                        ? "Product"
                                        : "Products"}
                                </div>

                                <Link
                                    href={`/creators/${creator.sellerId}`}
                                    className="group/link relative mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                                >
                                    View Products
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover/link:translate-x-1"
                                    />
                                </Link>

                                {/* Bottom accent */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D9A94A] transition-all duration-300 group-hover:w-full" />
                            </article>
                        ))}
                    </div>
                )}

                {/* Become a Seller CTA */}
                {!loading && !error && (
                    <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-[#E8CFF0] bg-white p-8 text-center shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                            <Store size={24} />
                        </div>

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
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                )}
            </section>
        </main>
    );
}
