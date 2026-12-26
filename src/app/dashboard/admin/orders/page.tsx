
"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Receipt,
    CheckCircle2,
    XCircle,
    Clock,
    RefreshCw,
    Eye,
    X,
    Filter,
    ShoppingBag,
    CalendarDays,
    UserRound,
    CircleDollarSign,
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

/* --------------------------------- Types --------------------------------- */

interface OrderItem {
    productId?: string;
    name?: string;
    quantity?: number;
    price?: number;
}

interface Order {
    orderId: string;
    date?: string;
    buyer: {
        name?: string;
        email?: string;
    };
    items: OrderItem[];
    totalAmount?: number;
    currency?: string;
    paymentStatus?: string;
    orderStatus?: string;
}

type OrderStatus =
    | "all"
    | "pending"
    | "paid"
    | "failed"
    | "expired"
    | "completed"
    | "cancelled";

const statusOptions: { label: string; value: OrderStatus }[] = [
    { label: "All Orders", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Paid", value: "paid" },
    { label: "Completed", value: "completed" },
    { label: "Failed", value: "failed" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Expired", value: "expired" },
];

const PAGE_SIZE = 10;

/* -------------------------------- Helpers -------------------------------- */

function formatDate(date?: string) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatAmount(amount?: number, currency?: string) {
    const value = Number(amount) || 0;
    const code = (currency || "USD").toUpperCase();

    try {
        return value.toLocaleString("en-US", {
            style: "currency",
            currency: code,
        });
    } catch {
        // Intl throws RangeError for anything that is not a valid ISO-4217
        // code (e.g. "US$", "dollars"), and this runs during render — so a
        // single odd currency would otherwise take the whole page down.
        return `${value.toFixed(2)} ${code}`;
    }
}

function StatusBadge({ status }: { status?: string }) {
    const key = (status || "pending").toLowerCase();

    const styles: Record<string, string> = {
        paid: "bg-[#E8F5EE] text-[#27866A] border-[#C4E4D2]",
        completed: "bg-[#E8F5EE] text-[#27866A] border-[#C4E4D2]",
        pending: "bg-[#FFF5E5] text-[#B88632] border-[#F2D9A9]",
        failed: "bg-[#FCEBEC] text-[#C34F5A] border-[#F2C9CD]",
        cancelled: "bg-[#FCEBEC] text-[#C34F5A] border-[#F2C9CD]",
        expired: "bg-[#F1EFF3] text-[#77718B] border-[#E4DEE8]",
    };

    const icons: Record<string, typeof CheckCircle2> = {
        paid: CheckCircle2,
        completed: CheckCircle2,
        pending: Clock,
        failed: XCircle,
        cancelled: XCircle,
        expired: Clock,
    };

    const Icon = icons[key] || Clock;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${styles[key] || styles.expired
                }`}
        >
            <Icon size={13} />
            {key}
        </span>
    );
}

/* --------------------------------- Page ---------------------------------- */

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const [status, setStatus] = useState<OrderStatus>("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const fetchOrders = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                status,
                search: search.trim(),
                page: String(page),
                limit: String(PAGE_SIZE),
            });

            const response = await fetch(
                `/api/backend/admin/orders?${params.toString()}`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to fetch orders.");
            }

            setOrders(result.orders || []);
            setTotal(result.total || 0);
            setTotalPages(result.totalPages || 0);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [status, search, page]);

    useEffect(
        () => defer(() => fetchOrders()),
        [fetchOrders, refreshKey]
    );

    const changeStatus = (next: OrderStatus) => {
        setStatus(next);
        setPage(1);
    };

    const changeSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    return (
        <DashboardShell>
            {/* Header */}
            <DashboardHeader
                eyebrow="ADMIN CONTROL CENTER"
                title="Order Management"
                description="Track every marketplace order, its payment state and buyer."
                icon={Receipt}
                backHref="/dashboard/admin"
                backLabel="Back to Dashboard"
                badge={
                    <RoleBadge
                        label="Orders"
                        sublabel={`${total} orders`}
                        icon={ShoppingBag}
                    />
                }
            />

            {/* Filters */}
            <section className="rounded-3xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#401047]">
                            Marketplace Orders
                        </h2>
                        <p className="mt-1 text-sm text-[#77718B]">
                            Search by order id, Stripe session or buyer email.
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

                <div className="relative">
                    <Search
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8AA3]"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => changeSearch(event.target.value)}
                        placeholder="Search order id, transaction id or buyer email..."
                        className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDFBFD] py-3 pl-11 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A89DAF] focus:border-[#8F51EA] focus:ring-4 focus:ring-[#8F51EA]/10"
                    />
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm text-[#77718B]">
                    <Filter size={17} />
                    <span>Filter by status</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                    {statusOptions.map((option) => {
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
                                {option.label}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E7F2] pt-4">
                    <p className="text-sm text-[#77718B]">
                        Showing{" "}
                        <span className="font-bold text-[#401047]">
                            {orders.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-bold text-[#401047]">
                            {total}
                        </span>{" "}
                        orders
                    </p>

                    <span className="text-xs font-medium text-[#A093A8]">
                        Page {page} of {Math.max(1, totalPages)}
                    </span>
                </div>
            </section>

            {/* Order List */}
            <section className="space-y-4">
                {loading ? (
                    <LoadingBlock label="Loading marketplace orders..." />
                ) : error ? (
                    <ErrorBanner
                        message={`Unable to load orders — ${error}`}
                        onRetry={() => setRefreshKey((key) => key + 1)}
                    />
                ) : orders.length === 0 ? (
                    <EmptyState
                        icon={Receipt}
                        title="No orders found"
                        description={
                            search
                                ? "Try a different search term."
                                : `There are no ${status === "all" ? "" : status
                                } orders to display right now.`
                        }
                    />
                ) : (
                    <AnimatePresence mode="popLayout">
                        {orders.map((order, index) => (
                            <motion.article
                                key={order.orderId}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: Math.min(index * 0.04, 0.25),
                                }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#59349A]/10"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="font-mono text-sm font-bold text-[#59349A]">
                                                #{(order.orderId ||
                                                    "").slice(-10)}
                                            </span>

                                            <StatusBadge
                                                status={order.paymentStatus}
                                            />
                                        </div>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#77718B]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <UserRound size={15} />
                                                {order.buyer?.name ||
                                                    order.buyer?.email ||
                                                    "Unknown buyer"}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <CalendarDays size={15} />
                                                {formatDate(order.date)}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <ShoppingBag size={15} />
                                                {order.items?.length || 0} item
                                                {(order.items?.length || 0) === 1
                                                    ? ""
                                                    : "s"}
                                            </span>
                                        </div>

                                        <p className="mt-2 truncate text-xs text-[#A093A8]">
                                            {order.items
                                                ?.map(
                                                    (item) =>
                                                        `${item.name || "Item"} ×${item.quantity || 1
                                                        }`
                                                )
                                                .join(", ")}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-4">
                                        <p className="text-lg font-extrabold text-[#401047]">
                                            {formatAmount(
                                                order.totalAmount,
                                                order.currency
                                            )}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedOrder(order)
                                            }
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAFB]"
                                        >
                                            <Eye size={16} />
                                            Details
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                )}
            </section>

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
                <PaginationBar
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    className="rounded-2xl border border-[#E8CFF0] bg-white p-4"
                />
            )}

            {/* Order Details Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#211329]/60 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedOrder(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            onClick={(event) => event.stopPropagation()}
                            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#F0E7F2] p-5 sm:p-6">
                                <h2 className="text-xl font-bold text-[#401047]">
                                    Order Details
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => setSelectedOrder(null)}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A] transition hover:bg-[#E8CFF0]"
                                    aria-label="Close order details"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="space-y-5 p-5 sm:p-6">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="font-mono text-sm font-bold text-[#59349A]">
                                        #{selectedOrder.orderId}
                                    </span>
                                    <span className="text-lg font-extrabold text-[#401047]">
                                        {formatAmount(
                                            selectedOrder.totalAmount,
                                            selectedOrder.currency
                                        )}
                                    </span>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Buyer
                                        </p>
                                        <p className="mt-1 break-all text-sm font-semibold text-[#401047]">
                                            {selectedOrder.buyer?.name ||
                                                "Not available"}
                                        </p>
                                        <p className="mt-0.5 break-all text-xs text-[#77718B]">
                                            {selectedOrder.buyer?.email || ""}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Placed
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-[#401047]">
                                            {formatDate(selectedOrder.date)}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Payment status
                                        </p>
                                        <div className="mt-1.5">
                                            <StatusBadge
                                                status={
                                                    selectedOrder.paymentStatus
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Order status
                                        </p>
                                        <div className="mt-1.5">
                                            <StatusBadge
                                                status={
                                                    selectedOrder.orderStatus
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-[#401047]">
                                        Items
                                    </h4>

                                    <div className="mt-2 space-y-2">
                                        {selectedOrder.items?.map(
                                            (item, index) => (
                                                <div
                                                    key={`${item.productId || index
                                                        }`}
                                                    className="flex items-center justify-between rounded-xl border border-[#F0E7F2] px-4 py-3 text-sm"
                                                >
                                                    <span className="min-w-0 truncate font-medium text-[#401047]">
                                                        {item.name || "Item"}
                                                    </span>

                                                    <span className="shrink-0 text-[#77718B]">
                                                        ×{item.quantity || 1} ·{" "}
                                                        {formatAmount(
                                                            item.price
                                                        )}
                                                    </span>
                                                </div>
                                            )
                                        )}

                                        {!selectedOrder.items?.length && (
                                            <p className="text-sm text-[#77718B]">
                                                No item details recorded for
                                                this order.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between rounded-xl bg-[#F3EAFB] px-4 py-3">
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                                        <CircleDollarSign size={16} />
                                        Total
                                    </span>
                                    <span className="text-base font-extrabold text-[#401047]">
                                        {formatAmount(
                                            selectedOrder.totalAmount,
                                            selectedOrder.currency
                                        )}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardShell>
    );
}
