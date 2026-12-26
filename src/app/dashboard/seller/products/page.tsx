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
    FileText,
    Layers,
    Image as ImageIcon,
    X,
    AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    DashboardShell,
    DashboardHeader,
    StatCard,
    SectionCard,
    LoadingBlock,
    EmptyState,
    Pagination as PaginationBar,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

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

    const [selectedProduct, setSelectedProduct] = useState<SellerProduct | null>(null);
    const [deleting, setDeleting] = useState(false);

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
                `/api/backend/sellers/my-products?${params.toString()}`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to fetch products.");
            }

            // Array.isArray, not `|| []`: a truthy non-array would survive
            // and throw `.map is not a function` on the next render.
            setProducts(Array.isArray(result.data) ? result.data : []);

            // Defaults first, then whatever arrived: a missing OR partial
            // `pagination` must not put `undefined` into fields that the
            // stat cards below read unconditionally on every render.
            setPagination({
                totalProducts: 0,
                currentPage: 1,
                totalPages: 0,
                pageSize: 10,
                ...result.pagination,
            });
        } catch (error) {
            console.error("Fetch seller products error:", error);
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, status]);

    useEffect(
        () => defer(() => fetchProducts()),
        [fetchProducts]
    );

    const handleDeleteProduct = async () => {
        if (!selectedProduct || deleting) return;

        try {
            setDeleting(true);

            const response = await fetch(
                `/api/backend/sellers/my-products/${selectedProduct._id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to delete product.");
            }

            toast.success("Product deleted successfully!");
            setSelectedProduct(null);

            // If this was the last item on the current page, go back one page.
            if (products.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                await fetchProducts();
            }

        } catch (error) {
            console.error("Delete product error:", error);
            toast.error(
                error instanceof Error ? error.message : "Failed to delete product."
            );
        } finally {
            setDeleting(false);
        }
    };

    const getStatusStyle = (productStatus: string) => {
        switch (productStatus) {
            case "approved":
                return "bg-green-100 text-green-700 ring-green-200";
            case "pending":
                return "bg-amber-100 text-amber-700 ring-amber-200";
            case "rejected":
                return "bg-red-100 text-red-700 ring-red-200";
            default:
                return "bg-gray-100 text-gray-700 ring-gray-200";
        }
    };

    return (
        <>
            <DashboardShell wide>
                <DashboardHeader
                    eyebrow="Products"
                    title="My Products"
                    description="Manage and monitor all your digital products."
                    icon={Package}
                    backHref="/dashboard/seller"
                    backLabel="Back to Dashboard"
                    actions={
                        <Link
                            href="/dashboard/seller/products/add"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                        >
                            <Plus size={18} />
                            Add New Product
                        </Link>
                    }
                />

                {/* Statistics */}
                <div className="grid gap-5 sm:grid-cols-3">
                    <StatCard
                        title="Total Products"
                        value={pagination.totalProducts}
                        icon={Package}
                        color="#59349A"
                        index={0}
                    />
                    <StatCard
                        title="Current Page"
                        value={pagination.currentPage}
                        icon={FileText}
                        color="#287A9E"
                        index={1}
                    />
                    <StatCard
                        title="Total Pages"
                        value={pagination.totalPages}
                        icon={Layers}
                        color="#8155B5"
                        index={2}
                    />
                </div>

                {/* Search and Filter */}
                <SectionCard
                    title="Search & Filter"
                    description="Narrow down your product list by keyword or status."
                    icon={Search}
                    delay={0.1}
                    action={
                        <button
                            type="button"
                            onClick={fetchProducts}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:opacity-50"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>
                    }
                >
                    <div className="flex flex-col gap-3 sm:flex-row">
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
                                className="w-full rounded-xl border border-[#E8CFF0] bg-white py-3 pl-11 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                            />
                        </div>

                        <select
                            value={status}
                            onChange={(event) => {
                                setStatus(event.target.value);
                                setPage(1);
                            }}
                            className="rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                        >
                            <option value="all">All Statuses</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                </SectionCard>

                {/* Products */}
                <SectionCard
                    title="All Products"
                    icon={Package}
                    delay={0.16}
                >
                    {loading ? (
                        <LoadingBlock label="Loading your products..." />
                    ) : products.length === 0 ? (
                        <EmptyState
                            icon={Package}
                            title="No Products Found"
                            description={
                                search || status !== "all"
                                    ? "Try changing your search or status filter."
                                    : "You haven't added any products yet. Start by adding your first digital product."
                            }
                            action={
                                !search && status === "all" ? (
                                    <Link
                                        href="/dashboard/seller/products/add"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                                    >
                                        <Plus size={17} />
                                        Add Your First Product
                                    </Link>
                                ) : undefined
                            }
                        />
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
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(product.status)}`}>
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
                                                            className="rounded-lg p-2 text-[#59349A] transition hover:bg-[#F3EAFB]"
                                                        >
                                                            <Eye size={17} />
                                                        </Link>

                                                        <Link
                                                            href={`/dashboard/seller/products/edit/${product._id}`}
                                                            title="Edit product"
                                                            className="rounded-lg p-2 text-[#59349A] transition hover:bg-[#F3EAFB]"
                                                        >
                                                            <Edit size={17} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedProduct(product)}
                                                            title="Delete product"
                                                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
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
                                    <div key={product._id} className="p-4">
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
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(product.status)}`}>
                                                {product.status}
                                            </span>

                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/products/${product._id}`}
                                                    className="rounded-lg p-2 text-[#59349A] hover:bg-[#F3EAFB]"
                                                >
                                                    <Eye size={17} />
                                                </Link>

                                                <Link
                                                    href={`/dashboard/seller/products/edit/${product._id}`}
                                                    className="rounded-lg p-2 text-[#59349A] hover:bg-[#F3EAFB]"
                                                >
                                                    <Edit size={17} />
                                                </Link>

                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedProduct(product)}
                                                    title="Delete product"
                                                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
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
                </SectionCard>

                {/* Pagination */}
                {!loading && pagination.totalPages > 1 && (
                    <PaginationBar
                        page={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        onPageChange={(nextPage) => setPage(nextPage)}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-4"
                    />
                )}
            </DashboardShell>

            {/* Delete Confirmation Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="w-full max-w-md rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-2xl"
                    >
                        <div className="mb-5 flex items-start justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                                <AlertTriangle size={24} />
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedProduct(null)}
                                disabled={deleting}
                                className="rounded-lg p-2 text-[#77718B] transition hover:bg-[#FDF5F3] disabled:opacity-50"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <h2 className="text-xl font-bold text-[#401047]">
                            Delete Product?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#77718B]">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-[#401047]">
                                {selectedProduct.name}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setSelectedProduct(null)}
                                disabled={deleting}
                                className="rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleDeleteProduct}
                                disabled={deleting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {deleting ? (
                                    <>
                                        <Loader2 size={17} className="animate-spin" />
                                        Deleting...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={17} />
                                        Delete Product
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </>
    );
}
