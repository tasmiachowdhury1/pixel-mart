"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Plus,
    Search,
    Package,
    Eye,
    Edit,
    Trash2,
    Loader2,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Image as ImageIcon,
} from "lucide-react";
import toast from "react-hot-toast";

interface SellerProduct {
    _id: string;
    name: string;
    category: string;
    thumbnail?: string;
    price: number;
    status: "approved" | "pending" | "rejected";
    createdAt: string;
}

interface Pagination {
    totalProducts: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SellerProductsPage() {
    const [products, setProducts] = useState<SellerProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<Pagination>({
        totalProducts: 0,
        currentPage: 1,
        totalPages: 0,
        pageSize: 10,
    });

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);

            const params = new URLSearchParams({
                page: String(page),
                limit: "10",
            });

            if (search.trim()) {
                params.set("search", search.trim());
            }

            if (status !== "all") {
                params.set("status", status);
            }

            const response = await fetch(
                `${API_URL}/api/sellers/my-products?${params.toString()}`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to fetch products."
                );
            }

            setProducts(result.data || []);
            setPagination(result.pagination);

        } catch (error) {
            console.error("Fetch seller products error:", error);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, status]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const getStatusStyle = (productStatus: string) => {
        switch (productStatus) {
            case "approved":
                return "bg-green-100 text-green-700";

            case "pending":
                return "bg-amber-100 text-amber-700";

            case "rejected":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="min-h-screen bg-[#FDF5F3] p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/dashboard/seller"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[#77718B] transition hover:text-[#59349A]"
                        >
                            <ChevronLeft size={16} />
                            Back to Dashboard
                        </Link>

                        <h1 className="text-2xl font-bold text-[#401047] sm:text-3xl">
                            My Products
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Manage and monitor all your digital products.
                        </p>
                    </div>

                    <Link
                        href="/dashboard/seller/products/add"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#48277F]"
                    >
                        <Plus size={18} />
                        Add New Product
                    </Link>
                </div>

                {/* Statistics */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-5">
                        <p className="text-sm text-[#77718B]">
                            Total Products
                        </p>
                        <p className="mt-2 text-2xl font-bold text-[#401047]">
                            {pagination.totalProducts}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-5">
                        <p className="text-sm text-[#77718B]">
                            Current Page
                        </p>
                        <p className="mt-2 text-2xl font-bold text-[#401047]">
                            {pagination.currentPage}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-5">
                        <p className="text-sm text-[#77718B]">
                            Total Pages
                        </p>
                        <p className="mt-2 text-2xl font-bold text-[#401047]">
                            {pagination.totalPages}
                        </p>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4 sm:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77718B]"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                            placeholder="Search your products..."
                            className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] py-3 pl-11 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A49BAD] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/15"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(event) => {
                            setStatus(event.target.value);
                            setPage(1);
                        }}
                        className="rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] px-4 py-3 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                    >
                        <option value="all">All Statuses</option>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    <button
                        onClick={fetchProducts}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#FDF5F3] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Products */}
                <div className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">
                    {loading ? (
                        <div className="flex min-h-72 items-center justify-center">
                            <Loader2
                                size={32}
                                className="animate-spin text-[#59349A]"
                            />
                        </div>
                    ) : products.length === 0 ? (
                        <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDF5F3] text-[#59349A]">
                                <Package size={30} />
                            </div>

                            <h3 className="text-lg font-bold text-[#401047]">
                                No Products Found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm text-[#77718B]">
                                {search || status !== "all"
                                    ? "Try changing your search or status filter."
                                    : "You haven't added any products yet. Start by adding your first digital product."}
                            </p>

                            {!search && status === "all" && (
                                <Link
                                    href="/dashboard/seller/products/add"
                                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277F]"
                                >
                                    <Plus size={17} />
                                    Add Your First Product
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left">
                                    <thead className="border-b border-[#E8CFF0] bg-[#FDF5F3]">
                                        <tr className="text-xs font-semibold uppercase tracking-wider text-[#77718B]">
                                            <th className="px-6 py-4">Product</th>
                                            <th className="px-6 py-4">Category</th>
                                            <th className="px-6 py-4">Price</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Created</th>
                                            <th className="px-6 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#F0E7F2]">
                                        {products.map((product, index) => (
                                            <motion.tr
                                                key={product._id}
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.04 }}
                                                className="transition hover:bg-[#FDF5F3]/60"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        {product.thumbnail ? (
                                                            <img
                                                                src={product.thumbnail}
                                                                alt={product.name}
                                                                className="h-12 w-12 rounded-xl object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF5F3] text-[#59349A]">
                                                                <ImageIcon size={20} />
                                                            </div>
                                                        )}

                                                        <span className="max-w-52 truncate text-sm font-semibold text-[#401047]">
                                                            {product.name}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-[#77718B]">
                                                    {product.category}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-[#401047]">
                                                    ${Number(product.price).toFixed(2)}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(product.status)}`}>
                                                        {product.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-[#77718B]">
                                                    {new Date(product.createdAt).toLocaleDateString()}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={`/products/${product._id}`}
                                                            title="View product"
                                                            className="rounded-lg p-2 text-[#59349A] transition hover:bg-[#F1EAF8]"
                                                        >
                                                            <Eye size={17} />
                                                        </Link>

                                                        <Link
                                                            href={`/dashboard/seller/products/edit/${product._id}`}
                                                            title="Edit product"
                                                            className="rounded-lg p-2 text-[#59349A] transition hover:bg-[#F1EAF8]"
                                                        >
                                                            <Edit size={17} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            disabled
                                                            title="Delete functionality will be added next"
                                                            className="cursor-not-allowed rounded-lg p-2 text-red-400 opacity-50"
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="divide-y divide-[#F0E7F2] md:hidden">
                                {products.map((product) => (
                                    <div
                                        key={product._id}
                                        className="p-4"
                                    >
                                        <div className="flex gap-3">
                                            {product.thumbnail ? (
                                                <img
                                                    src={product.thumbnail}
                                                    alt={product.name}
                                                    className="h-16 w-16 rounded-xl object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#FDF5F3] text-[#59349A]">
                                                    <ImageIcon size={22} />
                                                </div>
                                            )}

                                            <div className="min-w-0 flex-1">
                                                <h3 className="truncate text-sm font-bold text-[#401047]">
                                                    {product.name}
                                                </h3>

                                                <p className="mt-1 text-xs text-[#77718B]">
                                                    {product.category}
                                                </p>

                                                <p className="mt-1 font-semibold text-[#59349A]">
                                                    ${Number(product.price).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(product.status)}`}>
                                                {product.status}
                                            </span>

                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/products/${product._id}`}
                                                    className="rounded-lg p-2 text-[#59349A] hover:bg-[#F1EAF8]"
                                                >
                                                    <Eye size={17} />
                                                </Link>

                                                <Link
                                                    href={`/dashboard/seller/products/edit/${product._id}`}
                                                    className="rounded-lg p-2 text-[#59349A] hover:bg-[#F1EAF8]"
                                                >
                                                    <Edit size={17} />
                                                </Link>

                                                <button
                                                    type="button"
                                                    disabled
                                                    className="cursor-not-allowed rounded-lg p-2 text-red-400 opacity-50"
                                                    title="Delete functionality will be added next"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Pagination */}
                {!loading && pagination.totalPages > 1 && (
                    <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-sm text-[#77718B]">
                            Showing page{" "}
                            <span className="font-semibold text-[#401047]">
                                {pagination.currentPage}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-[#401047]">
                                {pagination.totalPages}
                            </span>
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setPage((current) => current - 1)}
                                disabled={page <= 1}
                                className="flex items-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F1EAF8] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={17} />
                                Previous
                            </button>

                            <button
                                onClick={() => setPage((current) => current + 1)}
                                disabled={page >= pagination.totalPages}
                                className="flex items-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F1EAF8] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}