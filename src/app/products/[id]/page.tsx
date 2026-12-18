
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ShoppingCart,
    Star,
    Download,
    ShieldCheck,
    Package,
} from "lucide-react";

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
    const router = useRouter();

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
            <main className="min-h-screen bg-[#FDF5F3] flex items-center justify-center">
                <p className="text-[#59349A] text-lg font-semibold">
                    Loading product...
                </p>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="min-h-screen bg-[#FDF5F3] flex flex-col items-center justify-center px-6 text-center">
                <Package size={48} className="text-[#59349A] mb-4" />

                <h1 className="text-2xl font-bold text-[#401047]">
                    Product Not Found
                </h1>

                <p className="mt-2 text-[#62566F]">
                    {error || "This product is not available."}
                </p>

                <Link
                    href="/products"
                    className="mt-6 rounded-xl bg-[#59349A] px-6 py-3 text-white font-semibold transition-colors hover:bg-[#8F51EA]"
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
        <main className="min-h-screen bg-[#FDF5F3]">
            <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-14">
                <Link
                    href="/products"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A] transition-colors hover:text-[#8F51EA]"
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* Product Images */}
                    <div>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8DDF0] bg-white">
                            {selectedImage && (
                                <Image
                                    src={selectedImage}
                                    alt={product.name}
                                    fill
                                    priority
                                    unoptimized
                                    className="object-cover"
                                />
                            )}

                            {hasDiscount && (
                                <span className="absolute left-5 top-5 rounded-full bg-[#59349A] px-4 py-2 text-sm font-bold text-white">
                                    {discountPercentage}% OFF
                                </span>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3">
                                {images.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        onClick={() => setSelectedImage(image)}
                                        className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white ${selectedImage === image
                                                ? "border-[#59349A]"
                                                : "border-[#E8DDF0]"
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
                        <span className="inline-block rounded-full border border-[#DCCCEB] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                            {product.category}
                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#401047] md:text-4xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-base leading-7 text-[#62566F]">
                            {product.shortDescription}
                        </p>

                        {/* Rating */}
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1 text-amber-500">
                                <Star size={18} fill="currentColor" />
                                <span className="font-bold text-[#401047]">
                                    {(product.averageRating || 0).toFixed(1)}
                                </span>
                            </div>

                            <span className="text-sm text-[#77718B]">
                                ({product.totalReviews || 0} reviews)
                            </span>

                            <span className="h-1 w-1 rounded-full bg-[#B8A9C4]" />

                            <span className="text-sm text-[#77718B]">
                                {product.totalSales || 0} sales
                            </span>
                        </div>

                        {/* Price */}
                        <div className="mt-7 rounded-2xl border border-[#E8DDF0] bg-white p-6">
                            <p className="text-sm font-medium text-[#77718B]">
                                Price
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-3">
                                <span className="text-4xl font-bold text-[#59349A]">
                                    ${displayPrice.toFixed(2)}
                                </span>

                                {hasDiscount && (
                                    <span className="text-lg text-[#8C8495] line-through">
                                        ${product.price.toFixed(2)}
                                    </span>
                                )}
                            </div>

                            <button
                                type="button"
                                disabled
                                className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#59349A] px-6 py-4 font-semibold text-white opacity-70"
                                title="Purchase functionality will be connected with the order system."
                            >
                                <ShoppingCart size={19} />
                                Buy Now
                            </button>

                            <p className="mt-3 text-center text-xs text-[#77718B]">
                                Purchase functionality will be connected in
                                the checkout section.
                            </p>
                        </div>

                        {/* Product Information */}
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 rounded-xl border border-[#E8DDF0] bg-white p-4">
                                <Download
                                    size={22}
                                    className="shrink-0 text-[#59349A]"
                                />
                                <div>
                                    <p className="text-xs text-[#77718B]">
                                        File Type
                                    </p>
                                    <p className="font-semibold text-[#401047]">
                                        {product.fileType}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl border border-[#E8DDF0] bg-white p-4">
                                <Package
                                    size={22}
                                    className="shrink-0 text-[#59349A]"
                                />
                                <div>
                                    <p className="text-xs text-[#77718B]">
                                        File Size
                                    </p>
                                    <p className="font-semibold text-[#401047]">
                                        {product.fileSize}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Creator Information */}
                        <div className="mt-6 rounded-2xl border border-[#E8DDF0] bg-white p-5">
                            <p className="mb-4 text-sm font-semibold text-[#77718B]">
                                CREATED BY
                            </p>

                            <div className="flex items-center gap-4">
                                {product.sellerImage ? (
                                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                                        <Image
                                            src={product.sellerImage}
                                            alt={product.sellerName || "Creator"}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E8F7] text-lg font-bold text-[#59349A]">
                                        {product.sellerName?.charAt(0) || "C"}
                                    </div>
                                )}

                                <div>
                                    <h3 className="font-bold text-[#401047]">
                                        {product.sellerName || "PixelMart Creator"}
                                    </h3>
                                    <p className="text-sm text-[#77718B]">
                                        Digital Product Creator
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <section className="mt-14 rounded-2xl border border-[#E8DDF0] bg-white p-6 md:p-9">
                    <h2 className="text-2xl font-bold text-[#401047]">
                        About This Product
                    </h2>

                    <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#62566F]">
                        {product.description || product.shortDescription}
                    </p>
                </section>
            </section>
        </main>
    );
}
