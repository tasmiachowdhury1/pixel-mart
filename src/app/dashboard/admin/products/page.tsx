"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
    Search,
    Package,
    CheckCircle2,
    XCircle,
    Clock,
    Loader2,
    RefreshCw,
    Eye,
    X,
    Store,
    CalendarDays,
    Filter,
    ShieldCheck,
} from "lucide-react";
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    LoadingBlock,
    ErrorBanner,
    EmptyState,
    Pagination as PaginationBar,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

interface Product {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    thumbnail?: string;
    category?: string;
    price?: number;
    status: "pending" | "approved" | "rejected";
    sellerId?: string;
    sellerName?: string;
    sellerImage?: string;
    createdAt?: string;
    rejectionReason?: string;
    fileType?: string;
    fileSize?: string;
    tags?: string[];
}

interface Pagination {
    totalProducts: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
}

type ProductStatus = "all" | "pending" | "approved" | "rejected";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statusOptions: {
    label: string;
    value: ProductStatus;
    icon: typeof Package;
}[] = [
        { label: "All Products", value: "all", icon: Package },
        { label: "Pending", value: "pending", icon: Clock },
        { label: "Approved", value: "approved", icon: CheckCircle2 },
        { label: "Rejected", value: "rejected", icon: XCircle },
    ];

const emptyPagination: Pagination = {
    totalProducts: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize: 10,
};

function formatDate(date?: string) {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatPrice(price?: number) {
    return `$${(Number(price) || 0).toFixed(2)}`;
}

function getProductImage(product: Product) {
    return product.image || product.thumbnail || "";
}

function StatusBadge({ status }: { status: ProductStatus }) {
    const styles = {
        pending: "bg-[#FFF5E5] text-[#B88632] border-[#F2D9A9]",
        approved: "bg-[#E8F5EE] text-[#27866A] border-[#C4E4D2]",
        rejected: "bg-[#FCEBEC] text-[#C34F5A] border-[#F2C9CD]",
        all: "bg-[#F3EAFB] text-[#59349A] border-[#E8CFF0]",
    };

    const icons = {
        pending: Clock,
        approved: CheckCircle2,
        rejected: XCircle,
        all: Package,
    };

    const labels = {
        pending: "Pending",
        approved: "Approved",
        rejected: "Rejected",
        all: "All",
    };

    const Icon = icons[status];

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${styles[status]}`}
        >
            <Icon size={13} />
            {labels[status]}
        </span>
    );
}

/* -------------------------------------------------------------------------- */
/*                              Product Card                                  */
/* -------------------------------------------------------------------------- */

function ProductCard({
    product,
    index,
    onApprove,
    onReject,
    onView,
    actionLoading,
}: {
    product: Product;
    index: number;
    onApprove: (product: Product) => void;
    onReject: (product: Product) => void;
    onView: (product: Product) => void;
    actionLoading: string | null;
}) {
    const image = getProductImage(product);
    const busy = actionLoading === product._id;

    return (
        <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.3) }}
            className="group overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#59349A]/10"
        >
            <div className="flex flex-col sm:flex-row">
                {/* Product Image */}
                <div className="relative h-52 shrink-0 overflow-hidden bg-[#F3EAFB] sm:h-auto sm:w-52">
                    {image ? (
                        <Image
                            src={image}
                            alt={product.name || "Product image"}
                            fill
                            sizes="(max-width: 640px) 100vw, 208px"
                            unoptimized
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full min-h-48 items-center justify-center text-[#A58AB9]">
                            <Package size={48} strokeWidth={1.3} />
                        </div>
                    )}

                    <div className="absolute left-3 top-3">
                        <StatusBadge status={product.status} />
                    </div>
                </div>

                {/* Product Details */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                    <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="min-w-0">
                                <h3 className="break-words text-lg font-bold text-[#401047]">
                                    {product.name}
                                </h3>

                                <p className="mt-1 text-sm text-[#77718B]">
                                    {product.category || "Uncategorized"}
                                </p>
                            </div>

                            <p className="shrink-0 text-lg font-extrabold text-[#59349A]">
                                {formatPrice(product.price)}
                            </p>
                        </div>

                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#77718B]">
                            {product.description || "No description provided."}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8D8295]">
                            <span className="inline-flex items-center gap-1.5">
                                <Store size={14} />
                                {product.sellerName || "Seller"}
                            </span>

                            <span className="inline-flex items-center gap-1.5">
                                <CalendarDays size={14} />
                                {formatDate(product.createdAt)}
                            </span>
                        </div>

                        {product.status === "rejected" &&
                            product.rejectionReason && (
                                <div className="mt-4 rounded-xl border border-[#F2C9CD] bg-[#FCEBEC] p-3">
                                    <p className="text-xs font-bold text-[#B84B55]">
                                        Rejection reason
                                    </p>
                                    <p className="mt-1 text-sm text-[#87535A]">
                                        {product.rejectionReason}
                                    </p>
                                </div>
                            )}
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E7F2] pt-4">
                        <button
                            type="button"
                            onClick={() => onView(product)}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAFB]"
                        >
                            <Eye size={16} />
                            View Details
                        </button>

                        {product.status === "pending" && (
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    disabled={busy || actionLoading !== null}
                                    onClick={() => onReject(product)}
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#F2C9CD] px-3.5 py-2.5 text-sm font-semibold text-[#C34F5A] transition hover:bg-[#FCEBEC] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <XCircle size={16} />
                                    Reject
                                </button>

                                <button
                                    type="button"
                                    disabled={busy || actionLoading !== null}
                                    onClick={() => onApprove(product)}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#27866A] px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#206E57] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {busy ? (
                                        <Loader2
                                            size={16}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <CheckCircle2 size={16} />
                                    )}
                                    Approve
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  Page                                      */
/* -------------------------------------------------------------------------- */

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [pagination, setPagination] =
        useState<Pagination>(emptyPagination);

    const [status, setStatus] = useState<ProductStatus>("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);
    const [rejectProduct, setRejectProduct] =
        useState<Product | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectLoading, setRejectLoading] = useState(false);

    const [refreshKey, setRefreshKey] = useState(0);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                status,
                search: search.trim(),
                page: String(pagination.currentPage),
                limit: String(pagination.pageSize),
            });

            const response = await fetch(
                `${API_URL}/api/admin/products?${params.toString()}`,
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
            setPagination((previous) => ({
                ...previous,
                ...result.pagination,
            }));
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [status, search, pagination.currentPage, pagination.pageSize]);

    useEffect(
        () => defer(() => fetchProducts()),
        [fetchProducts, refreshKey]
    );

    const changeStatus = (nextStatus: ProductStatus) => {
        setStatus(nextStatus);
        setPagination((previous) => ({
            ...previous,
            currentPage: 1,
        }));
    };

    const changeSearch = (value: string) => {
        setSearch(value);
        setPagination((previous) => ({
            ...previous,
            currentPage: 1,
        }));
    };

    const approveProduct = async (product: Product) => {
        const confirmed = window.confirm(
            `Are you sure you want to approve "${product.name}"?`
        );

        if (!confirmed) return;

        try {
            setActionLoading(product._id);

            const response = await fetch(
                `${API_URL}/api/admin/products/${product._id}/approve`,
                {
                    method: "PATCH",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to approve product."
                );
            }

            toast.success("Product approved successfully.");
            setSelectedProduct(null);
            setRefreshKey((key) => key + 1);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to approve product."
            );
        } finally {
            setActionLoading(null);
        }
    };

    const submitRejection = async () => {
        if (!rejectProduct) return;

        const reason = rejectionReason.trim();

        if (reason.length < 5 || reason.length > 500) {
            toast.error(
                "Rejection reason must be between 5 and 500 characters."
            );
            return;
        }

        try {
            setRejectLoading(true);
            setActionLoading(rejectProduct._id);

            const response = await fetch(
                `${API_URL}/api/admin/products/${rejectProduct._id}/reject`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        rejectionReason: reason,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to reject product."
                );
            }

            toast.success("Product rejected successfully.");

            setRejectProduct(null);
            setSelectedProduct(null);
            setRejectionReason("");
            setRefreshKey((key) => key + 1);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to reject product."
            );
        } finally {
            setRejectLoading(false);
            setActionLoading(null);
        }
    };

    const goToPage = (page: number) => {
        setPagination((previous) => ({
            ...previous,
            currentPage: page,
        }));
    };

    return (
        <DashboardShell>
                {/* Header */}
                <DashboardHeader
                    eyebrow="ADMIN CONTROL CENTER"
                    title="Product Management"
                    description="Review marketplace submissions and manage product approvals."
                    icon={ShieldCheck}
                    backHref="/dashboard/admin"
                    backLabel="Back to Dashboard"
                    badge={
                        <RoleBadge
                            label="Product Review"
                            sublabel={`${pagination.totalProducts} submissions`}
                            icon={Package}
                        />
                    }
                />

                {/* Filters */}
                <section className="rounded-3xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-[#401047]">
                                Marketplace Products
                            </h2>
                            <p className="mt-1 text-sm text-[#77718B]">
                                Search and filter submitted products.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setRefreshKey((key) => key + 1)}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAFB] disabled:opacity-50 lg:self-auto"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                        <div className="relative">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8AA3]"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) =>
                                    changeSearch(event.target.value)
                                }
                                placeholder="Search product name, description or category..."
                                className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDFBFD] py-3 pl-11 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A89DAF] focus:border-[#8F51EA] focus:ring-4 focus:ring-[#8F51EA]/10"
                            />
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#77718B]">
                            <Filter size={17} />
                            <span>Filter by status</span>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {statusOptions.map((option) => {
                            const Icon = option.icon;
                            const active = status === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => changeStatus(option.value)}
                                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${active
                                            ? "border-[#59349A] bg-[#59349A] text-white shadow-md shadow-[#59349A]/15"
                                            : "border-[#E8CFF0] bg-white text-[#77718B] hover:border-[#8F51EA]/50 hover:bg-[#F3EAFB] hover:text-[#59349A]"
                                        }`}
                                >
                                    <Icon size={16} />
                                    {option.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E7F2] pt-4">
                        <p className="text-sm text-[#77718B]">
                            Showing{" "}
                            <span className="font-bold text-[#401047]">
                                {products.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-bold text-[#401047]">
                                {pagination.totalProducts}
                            </span>{" "}
                            products
                        </p>

                        <span className="text-xs font-medium text-[#A093A8]">
                            Page {pagination.currentPage} of{" "}
                            {Math.max(1, pagination.totalPages)}
                        </span>
                    </div>
                </section>

                {/* Product List */}
                <section className="space-y-4">
                    {loading ? (
                        <LoadingBlock label="Loading marketplace products..." />
                    ) : error ? (
                        <ErrorBanner
                            message={`Unable to load products — ${error}`}
                            onRetry={() =>
                                setRefreshKey((key) => key + 1)
                            }
                        />
                    ) : products.length === 0 ? (
                        <EmptyState
                            icon={Package}
                            title="No products found"
                            description={
                                search
                                    ? "Try a different search term."
                                    : `There are no ${status === "all" ? "" : status} products to display right now.`
                            }
                        />
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {products.map((product, index) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                    index={index}
                                    onApprove={approveProduct}
                                    onReject={setRejectProduct}
                                    onView={setSelectedProduct}
                                    actionLoading={actionLoading}
                                />
                            ))}
                        </AnimatePresence>
                    )}
                </section>

                {/* Pagination */}
                {!loading &&
                    !error &&
                    pagination.totalPages > 1 && (
                        <PaginationBar
                            page={pagination.currentPage}
                            totalPages={pagination.totalPages}
                            onPageChange={goToPage}
                            className="rounded-2xl border border-[#E8CFF0] bg-white p-4"
                        />
                    )}

            {/* Product Details Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#211329]/60 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#F0E7F2] p-5 sm:p-6">
                                <h2 className="text-xl font-bold text-[#401047]">
                                    Product Details
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => setSelectedProduct(null)}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A] transition hover:bg-[#E8CFF0]"
                                    aria-label="Close product details"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="space-y-5 p-5 sm:p-6">
                                <div className="relative h-56 overflow-hidden rounded-2xl bg-[#F3EAFB]">
                                    {getProductImage(selectedProduct) ? (
                                        <Image
                                            src={getProductImage(selectedProduct)}
                                            alt={selectedProduct.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 600px"
                                            unoptimized
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-[#A58AB9]">
                                            <Package size={48} />
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <StatusBadge
                                        status={selectedProduct.status}
                                    />
                                    <span className="text-xl font-extrabold text-[#59349A]">
                                        {formatPrice(selectedProduct.price)}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-[#401047]">
                                        {selectedProduct.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-[#77718B]">
                                        {selectedProduct.category ||
                                            "Uncategorized"}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-[#401047]">
                                        Description
                                    </h4>
                                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#77718B]">
                                        {selectedProduct.description ||
                                            "No description provided."}
                                    </p>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Seller
                                        </p>
                                        <p className="mt-1 break-all text-sm font-semibold text-[#401047]">
                                            {selectedProduct.sellerName ||
                                                "Not available"}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Submitted
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-[#401047]">
                                            {formatDate(
                                                selectedProduct.createdAt
                                            )}
                                        </p>
                                    </div>

                                    {selectedProduct.fileType && (
                                        <div className="rounded-xl bg-[#FDF5F3] p-4">
                                            <p className="text-xs text-[#77718B]">
                                                File Type
                                            </p>
                                            <p className="mt-1 text-sm font-semibold text-[#401047]">
                                                {selectedProduct.fileType}
                                            </p>
                                        </div>
                                    )}

                                    {selectedProduct.fileSize && (
                                        <div className="rounded-xl bg-[#FDF5F3] p-4">
                                            <p className="text-xs text-[#77718B]">
                                                File Size
                                            </p>
                                            <p className="mt-1 text-sm font-semibold text-[#401047]">
                                                {selectedProduct.fileSize}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {selectedProduct.tags &&
                                    selectedProduct.tags.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-bold text-[#401047]">
                                                Tags
                                            </h4>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {selectedProduct.tags.map(
                                                    (tag, index) => (
                                                        <span
                                                            key={`${tag}-${index}`}
                                                            className="rounded-full bg-[#F3EAFB] px-3 py-1.5 text-xs font-medium text-[#59349A]"
                                                        >
                                                            {tag}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}

                                {selectedProduct.status === "pending" && (
                                    <div className="flex flex-wrap justify-end gap-3 border-t border-[#F0E7F2] pt-5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setRejectProduct(
                                                    selectedProduct
                                                )
                                            }
                                            disabled={actionLoading !== null}
                                            className="rounded-xl border border-[#F2C9CD] px-4 py-2.5 text-sm font-semibold text-[#C34F5A] transition hover:bg-[#FCEBEC] disabled:opacity-50"
                                        >
                                            Reject Product
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                approveProduct(selectedProduct)
                                            }
                                            disabled={actionLoading !== null}
                                            className="rounded-xl bg-[#27866A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#206E57] disabled:opacity-50"
                                        >
                                            Approve Product
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Rejection Modal */}
            <AnimatePresence>
                {rejectProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211329]/60 p-4 backdrop-blur-sm"
                        onClick={() => {
                            if (!rejectLoading) {
                                setRejectProduct(null);
                                setRejectionReason("");
                            }
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCEBEC] text-[#C34F5A]">
                                        <XCircle size={22} />
                                    </span>

                                    <div>
                                        <h2 className="text-lg font-bold text-[#401047]">
                                            Reject Product
                                        </h2>
                                        <p className="text-xs text-[#77718B]">
                                            {rejectProduct.name}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    disabled={rejectLoading}
                                    onClick={() => {
                                        setRejectProduct(null);
                                        setRejectionReason("");
                                    }}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A] transition hover:bg-[#E8CFF0] disabled:opacity-50"
                                    aria-label="Close rejection modal"
                                >
                                    <X size={17} />
                                </button>
                            </div>

                            <div className="mt-6">
                                <label
                                    htmlFor="rejectionReason"
                                    className="mb-2 block text-sm font-semibold text-[#401047]"
                                >
                                    Reason for rejection
                                </label>

                                <textarea
                                    id="rejectionReason"
                                    rows={4}
                                    maxLength={500}
                                    value={rejectionReason}
                                    onChange={(event) =>
                                        setRejectionReason(event.target.value)
                                    }
                                    placeholder="Explain why this product cannot be approved..."
                                    className="w-full resize-none rounded-xl border border-[#E8CFF0] bg-[#FDFBFD] p-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A89DAF] focus:border-[#8F51EA] focus:ring-4 focus:ring-[#8F51EA]/10"
                                />

                                <p className="mt-2 text-right text-xs text-[#9990A3]">
                                    {rejectionReason.length}/500 characters
                                </p>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={rejectLoading}
                                    onClick={() => {
                                        setRejectProduct(null);
                                        setRejectionReason("");
                                    }}
                                    className="rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#77718B] transition hover:bg-[#F3EAFB] disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={submitRejection}
                                    disabled={
                                        rejectLoading ||
                                        rejectionReason.trim().length < 5
                                    }
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#C34F5A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A93E49] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {rejectLoading && (
                                        <Loader2
                                            size={16}
                                            className="animate-spin"
                                        />
                                    )}
                                    Confirm Rejection
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardShell>
    );
}