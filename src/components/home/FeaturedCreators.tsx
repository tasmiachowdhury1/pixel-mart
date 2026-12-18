
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users, Package, Sparkles } from "lucide-react";

interface Creator {
    sellerId: string;
    name: string;
    image: string;
    publishedProducts: number;
}

export default function FeaturedCreators() {
    const [creators, setCreators] = useState<Creator[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCreators = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL;

                if (!apiUrl) {
                    throw new Error("API URL is not configured");
                }

                const response = await fetch(
                    `${apiUrl}/api/creators`
                );

                if (!response.ok) {
                    throw new Error("Failed to load creators");
                }

                const data = await response.json();

                setCreators(data.creators || []);
            } catch (error) {
                console.error("Creator fetching error:", error);
                setError("Unable to load creators right now.");
            } finally {
                setLoading(false);
            }
        };

        fetchCreators();
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Decoration: floating sparkles */}
            <Sparkles
                size={30}
                className="pointer-events-none absolute left-5 top-24 text-[#D9A94A]/60"
            />
            <Sparkles
                size={18}
                className="pointer-events-none absolute right-8 top-36 text-[#8F51EA]/40"
            />
            <Sparkles
                size={38}
                className="pointer-events-none absolute bottom-24 left-12 text-[#BE3984]/25"
            />
            <Sparkles
                size={22}
                className="pointer-events-none absolute bottom-20 right-16 text-[#D9A94A]/50"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-12">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                            <Sparkles size={14} />
                            Meet The Creators
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                            Discover Our{" "}
                            <span className="text-[#D9A94A]">
                                Featured Creators
                            </span>
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                            Meet the talented people behind the digital
                            products you love. Explore their creativity
                            and discover something inspiring.
                        </p>
                    </div>

                    <div className="mt-6 text-center">
                        <Link
                            href="/creators"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#59349A] transition-colors hover:text-[#BE3984]"
                        >
                            Explore Creators
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-64 animate-pulse rounded-2xl bg-[#E8CFF0]"
                            />
                        ))}
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <p className="rounded-xl bg-[#E8CFF0] p-6 text-center text-[#59349A]">
                        {error}
                    </p>
                )}

                {/* Empty State */}
                {!loading && !error && creators.length === 0 && (
                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-12 text-center">
                        <Users
                            size={40}
                            className="mx-auto mb-4 text-[#8F51EA]"
                        />
                        <h3 className="text-xl font-bold text-[#401047]">
                            Creators Coming Soon
                        </h3>
                        <p className="mt-2 text-sm text-[#77718B]">
                            Our creative community is growing. Check back soon!
                        </p>
                    </div>
                )}

                {/* Creator Cards */}
                {!loading && !error && creators.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {creators.map((creator) => (
                            <div
                                key={creator.sellerId}
                                className="group rounded-2xl border border-[#E8CFF0] bg-white p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA] hover:shadow-xl"
                            >
                                {/* Creator Image */}
                                <div className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-4 border-[#E8CFF0] transition-transform duration-300 group-hover:scale-110">
                                    {creator.image ? (
                                        <Image
                                            src={creator.image}
                                            alt={creator.name}
                                            fill
                                            sizes="96px"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-[#E8CFF0] text-3xl font-bold text-[#59349A]">
                                            {creator.name?.charAt(0) || "C"}
                                        </div>
                                    )}
                                </div>

                                {/* Creator Name */}
                                <h3 className="text-lg font-bold text-[#401047]">
                                    {creator.name}
                                </h3>

                                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#8F51EA]">
                                    PixelMart Creator
                                </p>

                                {/* Product Count */}
                                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#FDF5F3] px-4 py-3">
                                    <Package
                                        size={17}
                                        className="text-[#8F51EA]"
                                    />
                                    <span className="text-sm font-semibold text-[#59349A]">
                                        {creator.publishedProducts} Published Products
                                    </span>
                                </div>

                                {/* Profile Link */}
                                <Link
                                    href={`/creators/${creator.sellerId}`}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#BE3984] transition-all hover:gap-3"
                                >
                                    View Profile
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
