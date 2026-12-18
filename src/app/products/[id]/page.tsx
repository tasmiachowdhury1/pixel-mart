
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    ShoppingCart,
    Star,
    Download,
    ShieldCheck,
    Package,
} from "lucide-react";
import ProductReviews from "@/app/products/ProductReviews";

interface Product {
    _id: string;
    name: string;
    slug: string;
    shortDescription?: string;
    description?: string;
    category: string;
    thumbnail: string;
    previewImages?: string[];
    price: number;
    discountPrice?: number;
    fileType: string;
    fileSize: string;
    averageRating?: number;
    totalReviews?: number;
    totalSales?: number;
    sellerId?: string;
    sellerName?: string;
    sellerImage?: string;
}

interface ProductApiResponse {
    success: boolean;
    product?: Product;
    message?: string;
}

export default function ProductDetailsPage() {
    const params = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/products/${params.id}`
                );

                const result: ProductApiResponse = await response.json();

                if (!response.ok || !result.success || !result.product) {
                    throw new Error(
                        result.message || "Product could not be found."
                    );
                }

                setProduct(result.product);
                setSelectedImage(
                    result.product.thumbnail ||
                    result.product.previewImages?.[0] ||
                    ""
                );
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

        if (params.id) {
            fetchProduct();
        }
    }, [params.id]);

    if (loading) {
        return (
            <main className="min-h-screen bg-[#FDF5F3] px-5 py-10 md:px-8 lg:py-14">
                <div className="mx-auto max-w-7xl">
                    <div className="h-9 w-40 animate-pulse rounded-full bg-white" />

                    <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                        <div className="space-y-4">
                            <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-white" />

                            <div className="grid grid-cols-4 gap-3">
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="aspect-square animate-pulse rounded-xl bg-white"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="h-8 w-36 animate-pulse rounded-full bg-white" />
                            <div className="h-11 w-4/5 animate-pulse rounded-xl bg-white" />
                            <div className="h-5 w-full animate-pulse rounded-lg bg-white" />
                            <div className="h-24 w-full animate-pulse rounded-2xl bg-white" />
                            <div className="h-44 w-full animate-pulse rounded-2xl bg-white" />
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                    <Package size={30} />
                </div>

                <h1 className="mt-6 text-2xl font-bold text-[#401047]">
                    Product Not Found
                </h1>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                    {error || "This product is not available."}
                </p>

                <Link
                    href="/products"
                    className="mt-7 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                >
                    Explore Products
                </Link>
            </main>
        );
    }

    const images = Array.from(
        new Set(
            [product.thumbnail, ...(product.previewImages || [])].filter(
                Boolean
            )
        )
    );

    const selectedImageIndex = Math.max(
        images.indexOf(selectedImage),
        0
    );

    const hasDiscount =
        typeof product.discountPrice === "number" &&
        product.discountPrice < product.price;

    const displayPrice = hasDiscount
        ? product.discountPrice!
        : product.price;

    const discountPercentage = hasDiscount
        ? Math.round(
            ((product.price - product.discountPrice!) / product.price) * 100
        )
        : 0;

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDF5F3]">

            {/* Decoration */}
            <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#E8CFF0]/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 top-48 h-96 w-96 rounded-full bg-[#D9A94A]/12 blur-3xl" />

            <section className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-14">

                {/* Back link */}
                <Link
                    href="/products"
                    className="group mb-8 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:text-[#401047]"
                >
                    <ArrowLeft
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-x-1"
                    />
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">

                    {/* Product Images */}
                    <div>
                        <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">
                            {selectedImage ? (
                                <Image
                                    src={selectedImage}
                                    alt={product.name}
                                    fill
                                    priority
                                    unoptimized
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E8CFF0]">
                                        <Package
                                            size={34}
                                            className="text-[#59349A]"
                                        />
                                    </div>
                                </div>
                            )}

                            {hasDiscount && (
                                <span className="absolute left-4 top-4 rounded-full bg-[#D9A94A] px-4 py-2 text-sm font-extrabold text-[#401047] shadow-md">
                                    {discountPercentage}% OFF
                                </span>
                            )}

                            {images.length > 1 && (
                                <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#401047] shadow-sm backdrop-blur-sm">
                                    {selectedImageIndex + 1} / {images.length}
                                </span>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                                {images.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        onClick={() => setSelectedImage(image)}
                                        aria-label={`View image ${index + 1}`}
                                        className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all duration-300 ${selectedImage === image
                                            ? "border-[#8F51EA] shadow-md"
                                            : "border-[#E8CFF0] opacity-70 hover:-translate-y-0.5 hover:opacity-100"
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.name} preview ${index + 1}`}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Information */}
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm">
                                <Package size={14} className="text-[#BE3984]" />
                                {product.category}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#401047] px-4 py-2 text-xs font-semibold text-white">
                                <Download size={13} />
                                Digital Download
                            </span>
                        </div>

                        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#401047] md:text-4xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-base leading-7 text-[#77718B]">
                            {product.shortDescription}
                        </p>

                        {/* Rating */}
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-sm font-bold text-[#401047] shadow-sm">
                                <Star
                                    size={15}
                                    className="fill-[#D9A94A] text-[#D9A94A]"
                                />
                                {(product.averageRating || 0).toFixed(1)}
                                <span className="text-xs font-medium text-[#77718B]">
                                    ({product.totalReviews || 0} reviews)
                                </span>
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFF0] bg-white px-3.5 py-1.5 text-sm font-medium text-[#77718B] shadow-sm">
                                {product.totalSales || 0} sales
                            </span>
                        </div>

                        {/* Price */}
                        <div className="mt-7 overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">
                            <div className="p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                        Price
                                    </p>

                                    {hasDiscount && (
                                        <span className="rounded-full bg-[#D9A94A] px-3 py-1 text-xs font-extrabold text-[#401047]">
                                            SAVE {discountPercentage}%
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                                    <span className="text-4xl font-extrabold text-[#401047]">
                                        ${displayPrice.toFixed(2)}
                                    </span>

                                    {hasDiscount && (
                                        <span className="text-lg text-[#A18BA5] line-through">
                                            ${product.price.toFixed(2)}
                                        </span>
                                    )}
                                </div>

                                <ul className="mt-4 space-y-2.5 text-sm text-[#77718B]">
                                    <li className="flex items-center gap-2.5">
                                        <Download
                                            size={15}
                                            className="text-[#8F51EA]"
                                        />
                                        Instant access after purchase
                                    </li>

                                    <li className="flex items-center gap-2.5">
                                        <ShieldCheck
                                            size={15}
                                            className="text-[#8F51EA]"
                                        />
                                        Secure &amp; protected checkout
                                    </li>
                                </ul>

                                <button
                                    type="button"
                                    disabled
                                    className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-4 text-sm font-semibold text-white opacity-75 transition-all duration-300"
                                    title="Purchase functionality will be connected with the order system."
                                >
                                    <ShoppingCart size={19} />
                                    Buy Now
                                </button>

                                <p className="mt-3 text-center text-xs text-[#A18BA5]">
                                    Purchase will be available once checkout is
                                    connected.
                                </p>
                            </div>
                        </div>

                        {/* Product Information */}
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA]">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                    <Download size={20} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#A18BA5]">
                                        File Type
                                    </p>
                                    <p className="truncate font-bold text-[#401047]">
                                        {product.fileType}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA]">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8CFF0] text-[#59349A]">
                                    <Package size={20} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#A18BA5]">
                                        File Size
                                    </p>
                                    <p className="truncate font-bold text-[#401047]">
                                        {product.fileSize}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Creator Information */}
                        <div className="mt-6 rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#A18BA5]">
                                Created By
                            </p>

                            <div className="flex items-center gap-4">
                                {product.sellerImage ? (
                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-[#E8CFF0]">
                                        <Image
                                            src={product.sellerImage}
                                            alt={product.sellerName || "Creator"}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-[#E8CFF0] bg-[#FDF5F3] text-lg font-bold text-[#59349A]">
                                        {(product.sellerName || "C")
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-bold text-[#401047]">
                                        {product.sellerName || "PixelMart Creator"}
                                    </h3>
                                    <p className="text-sm text-[#77718B]">
                                        Digital Product Creator
                                    </p>
                                </div>

                                {product.sellerId && (
                                    <Link
                                        href={`/creators/${product.sellerId}`}
                                        className="group/link inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E8CFF0] px-4 py-2 text-xs font-bold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                                    >
                                        View Profile
                                        <ArrowRight
                                            size={14}
                                            className="transition-transform duration-300 group-hover/link:translate-x-0.5"
                                        />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <section className="relative mt-14 overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm md:p-9">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#E8CFF0]/50 blur-2xl" />

                    <div className="relative">
                        <h2 className="flex items-center gap-3 text-2xl font-bold text-[#401047]">
                            About This Product
                            <span className="h-1 w-10 rounded-full bg-[#D9A94A]" />
                        </h2>

                        <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#77718B]">
                            {product.description || product.shortDescription}
                        </p>
                    </div>
                </section>

                {/* Product Reviews */}
                <ProductReviews productId={product._id} />

                {/* Explore More */}
                <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-[#E8DDF0] bg-white p-8 text-center shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A]">
                        <Package size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-[#401047]">
                        Discover more digital products
                    </h3>

                    <p className="max-w-md text-sm leading-6 text-[#77718B]">
                        Templates, graphics, UI kits and source code — all made
                        by talented creators.
                    </p>

                    <Link
                        href="/products"
                        className="group mt-1 inline-flex items-center gap-2 rounded-xl bg-[#401047] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A]"
                    >
                        Explore Products
                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </section>
        </main>
    );
}
