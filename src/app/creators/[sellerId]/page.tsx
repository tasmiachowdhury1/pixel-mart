
"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Package,
    Store,
    Star,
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
                    <div className="h-9 w-40 animate-pulse rounded-full bg-white" />

                    <div className="mt-6 flex items-center gap-4 rounded-3xl border border-[#E8CFF0] bg-white px-6 py-7 md:px-9">
                        <div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-[#F1E8F4]" />

                        <div className="flex-1 space-y-3">
                            <div className="h-5 w-28 animate-pulse rounded-full bg-[#F1E8F4]" />
                            <div className="h-7 w-52 animate-pulse rounded bg-[#F1E8F4]" />
                            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[#F1E8F4]" />
                        </div>

                        <div className="hidden gap-3 md:flex">
                            <div className="h-16 w-28 animate-pulse rounded-2xl bg-[#F1E8F4]" />
                            <div className="h-16 w-28 animate-pulse rounded-2xl bg-[#F1E8F4]" />
                        </div>
                    </div>

                    <div className="mt-12 h-8 w-64 animate-pulse rounded-lg bg-white" />

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white"
                            >
                                <div className="aspect-[4/3] animate-pulse bg-[#F3E9F6]" />
                                <div className="space-y-3 p-5">
                                    <div className="h-3 w-1/3 rounded bg-[#E8CFF0]" />
                                    <div className="h-5 w-3/4 rounded bg-[#E8CFF0]" />
                                    <div className="h-9 w-full rounded bg-[#E8CFF0]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        );
    }

    if (error || !creator) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                    <Store size={30} />
                </div>

                <h1 className="mt-6 text-2xl font-bold text-[#401047]">
                    Creator Not Found
                </h1>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                    {error || "This creator profile is not available."}
                </p>

                <Link
                    href="/creators"
                    className="mt-7 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                >
                    Explore Creators
                </Link>
            </main>
        );
    }

    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    const initial = (creator.name || "C").charAt(0).toUpperCase();

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Decoration */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#E8CFF0]/45 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 top-56 h-96 w-96 rounded-full bg-[#D9A94A]/10 blur-3xl" />
            <div className="pointer-events-none absolute left-1/2 top-[26rem] hidden h-24 w-24 -translate-x-1/2 rotate-45 rounded-2xl border border-[#E8CFF0] lg:block" />

            <section className="relative mx-auto max-w-6xl px-5 py-10 md:px-8 lg:py-14">

                {/* Back link */}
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

                {/* Creator Header */}
                <div className="relative mt-6 overflow-hidden rounded-3xl bg-[#401047] px-6 py-7 shadow-[0_25px_60px_rgba(64,16,71,0.25)] md:px-9 md:py-8">

                    {/* Pixel grid texture */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1.2px,transparent_1.2px)] [background-size:18px_18px] opacity-50" />

                    {/* Glows */}
                    <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#8F51EA]/45 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-[#D9A94A]/25 blur-3xl" />

                    {/* Gold corner accent */}
                    <div className="pointer-events-none absolute left-0 top-0 h-1.5 w-36 bg-gradient-to-r from-[#D9A94A] to-transparent" />

                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                        {/* Identity */}
                        <div className="flex items-center gap-4">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D9A94A]/70 bg-[#E8CFF0] shadow-[0_10px_25px_rgba(0,0,0,0.3)]">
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
                            </div>

                            <div className="min-w-0">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A94A] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#401047]">
                                    <Store size={11} />
                                    PixelMart Creator
                                </span>

                                <h1 className="mt-2 truncate text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                                    {creator.name}
                                </h1>

                                <p className="mt-1 truncate text-sm text-white/60">
                                    Digital products & creative resources
                                </p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-3">
                            <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center">
                                <p className="text-xl font-extrabold text-[#D9A94A]">
                                    {creator.publishedProducts}
                                </p>
                                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                                    Products
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center">
                                <p className="text-xl font-extrabold text-white">
                                    {categoryCount}
                                </p>
                                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                                    {categoryCount === 1
                                        ? "Category"
                                        : "Categories"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products */}
                <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                            Published Products
                            <span className="h-1 w-10 rounded-full bg-[#D9A94A]" />
                        </h2>

                        <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#59349A] shadow-sm">
                            <Package size={13} className="text-[#8F51EA]" />
                            {products.length}{" "}
                            {products.length === 1 ? "product" : "products"} by{" "}
                            {creator.name}
                        </p>
                    </div>

                    {products.length > 0 && (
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
                    )}
                </div>

                {products.length === 0 ? (
                    <div className="mt-6 flex flex-col items-center rounded-2xl border border-[#E8CFF0] bg-white px-5 py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                            <Package size={30} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#401047]">
                            No published products yet
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                            {creator.name} has not published anything so far.
                            Explore the marketplace while you wait.
                        </p>

                        <Link
                            href="/products"
                            className="mt-6 rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                        >
                            Explore Products
                        </Link>
                    </div>
                ) : (
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
                                <article
                                    key={product._id}
                                    className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA] hover:shadow-xl"
                                >
                                    {/* Top accent */}
                                    <div className="absolute left-0 top-0 z-10 h-1 w-0 bg-[#D9A94A] transition-all duration-500 group-hover:w-full" />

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
                                            <ArrowRight size={20} />
                                        </div>
                                    </div>

                                    {/* Product Information */}
                                    <div className="p-5">
                                        <div className="flex items-center">
                                            <span className="flex items-center gap-1.5 rounded-full bg-[#FDF5F3] px-3 py-1.5 text-xs font-bold text-[#401047]">
                                                <Star
                                                    size={13}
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
            </section>
        </main>
    );
}
