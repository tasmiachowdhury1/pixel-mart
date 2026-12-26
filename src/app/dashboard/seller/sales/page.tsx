"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    CircleDollarSign,
    Clock,
    Package,
    RefreshCw,
    Search,
    ShoppingBag,
    UserRound,
    Wallet,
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

interface OrderItem {
    productId: string;
    name: string;
    thumbnail: string;
    category: string;
    price: number;
    quantity: number;
    fileType: string;
    fileSize: string;
}

interface SellerOrder {
    _id: string;
    buyerName: string;
    buyerEmail: string;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
    items: OrderItem[];
    sellerGross: number;
    sellerEarnings: number;
    totalItems: number;
}

interface OrderSummary {
    totalOrders: number;
    totalSales: number;
    grossEarnings: number;
    totalEarnings: number;
}

interface Pagination {
    currentPage: number;
    totalPages: number;
    totalOrders: number;
    pageSize: number;
}

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount || 0);

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

export default function SellerOrdersPage() {
    const [orders, setOrders] = useState<SellerOrder[]>([]);
    const [summary, setSummary] = useState<OrderSummary>({
        totalOrders: 0,
        totalSales: 0,
        grossEarnings: 0,
        totalEarnings: 0,
    });

    const [pagination, setPagination] = useState<Pagination>({
        currentPage: 1,
        totalPages: 1,
        totalOrders: 0,
        pageSize: 10,
    });

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

    const fetchOrders = useCallback(async (page = 1, isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await fetch(
                `/api/backend/sellers/my-orders?page=${page}&limit=10`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to load orders.");
            }

            setOrders(result.data || []);
            setSummary(result.summary || {
                totalOrders: 0,
                totalSales: 0,
                grossEarnings: 0,
                totalEarnings: 0,
            });
            setPagination(result.pagination || {
                currentPage: 1,
                totalPages: 1,
                totalOrders: 0,
                pageSize: 10,
            });
        } catch (error) {
            console.error("Seller orders error:", error);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Unable to load seller orders."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(
        () => defer(() => fetchOrders(1)),
        [fetchOrders]
    );

    const filteredOrders = orders.filter((order) => {
        const keyword = search.toLowerCase();

        return (
            order.buyerName?.toLowerCase().includes(keyword) ||
            order.buyerEmail?.toLowerCase().includes(keyword) ||
            order._id?.toLowerCase().includes(keyword) ||
            order.items?.some((item) =>
                item.name?.toLowerCase().includes(keyword)
            )
        );
    });

    const statCards = [
        {
            label: "Total Orders",
            value: summary.totalOrders,
            icon: ShoppingBag,
            description: "Orders containing your products",
            color: "#59349A",
        },
        {
            label: "Units Sold",
            value: summary.totalSales,
            icon: Package,
            description: "Total products sold",
            color: "#27866A",
        },
        {
            label: "Gross Sales",
            value: formatCurrency(summary.grossEarnings),
            icon: CircleDollarSign,
            description: "Before platform commission",
            color: "#B88632",
        },
        {
            label: "Your Earnings",
            value: formatCurrency(summary.totalEarnings),
            icon: Wallet,
            description: "After 10% platform commission",
            color: "#287A9E",
        },
    ];

    return (
        <DashboardShell>
            <DashboardHeader
                eyebrow="Orders"
                title="Customer Orders"
                description="Track purchases containing your digital products and monitor your earnings."
                icon={ShoppingBag}
                backHref="/dashboard/seller"
                backLabel="Back to Dashboard"
                actions={
                    <button
                        type="button"
                        onClick={() => fetchOrders(pagination.currentPage, true)}
                        disabled={loading || refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                }
            />

            {/* Summary Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((card, index) => (
                    <StatCard
                        key={card.label}
                        title={card.label}
                        value={card.value}
                        icon={card.icon}
                        color={card.color}
                        description={card.description}
                        index={index}
                    />
                ))}
            </div>

            {/* Orders Section */}
            <SectionCard
                title="All Orders"
                description={`${pagination.totalOrders} paid orders found`}
                icon={ShoppingBag}
                delay={0.15}
                action={
                    <div className="relative w-64 max-w-full">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9990A5]"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search buyer, product or order..."
                            className="w-full rounded-xl border border-[#E8CFF0] bg-white py-3 pl-10 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                        />
                    </div>
                }
            >
                {loading ? (
                    <LoadingBlock label="Loading your orders..." />
                ) : filteredOrders.length === 0 ? (
                    <EmptyState
                        icon={ShoppingBag}
                        title={search ? "No matching orders" : "No orders yet"}
                        description={
                            search
                                ? "Try searching with another buyer name, email, product name or order ID."
                                : "When customers purchase your approved products, their paid orders will appear here."
                        }
                        action={
                            search ? (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                                >
                                    Clear Search
                                </button>
                            ) : (
                                <Link
                                    href="/dashboard/seller/products"
                                    className="rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A]"
                                >
                                    View My Products
                                </Link>
                            )
                        }
                    />
                ) : (
                    <>
                        <div className="divide-y divide-[#F0E8F2]">
                            {filteredOrders.map((order, index) => {
                                // The fetch only proves HTTP success, not
                                // shape. Normalising here keeps a row that is
                                // missing `_id` or `items` from throwing in
                                // the JSX below and blanking the whole page.
                                const orderId = order._id || "";
                                const items = Array.isArray(order.items)
                                    ? order.items
                                    : [];

                                const isExpanded = selectedOrder === orderId;

                                return (
                                    <motion.div
                                        key={orderId}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.04 }}
                                        className="p-5 transition hover:bg-[#FDFBFE]"
                                    >
                                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                                            {/* Order Information */}
                                            <div className="min-w-0 flex-1">
                                                <div className="mb-3 flex flex-wrap items-center gap-2">
                                                    <span className="rounded-full bg-[#F3EAFB] px-3 py-1 text-xs font-bold text-[#59349A] ring-1 ring-inset ring-[#E8CFF0]">
                                                        #{orderId.slice(-8).toUpperCase()}
                                                    </span>

                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-200">
                                                        <CheckCircle2 size={13} />
                                                        Paid
                                                    </span>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#77718B]">
                                                    <span className="inline-flex items-center gap-2">
                                                        <UserRound size={15} />
                                                        {order.buyerName || "Customer"}
                                                    </span>

                                                    <span className="inline-flex items-center gap-2 break-all">
                                                        {order.buyerEmail}
                                                    </span>

                                                    <span className="inline-flex items-center gap-2">
                                                        <CalendarDays size={15} />
                                                        {formatDate(order.createdAt)}
                                                    </span>
                                                </div>

                                                <p className="mt-3 text-sm font-medium text-[#401047]">
                                                    {items.length} product type
                                                    {items.length !== 1 ? "s" : ""}
                                                    {" · "}
                                                    {order.totalItems} unit
                                                    {order.totalItems !== 1 ? "s" : ""}
                                                </p>
                                            </div>

                                            {/* Earnings */}
                                            <div className="flex flex-wrap items-center justify-between gap-5 lg:justify-end">
                                                <div>
                                                    <p className="text-xs text-[#77718B]">
                                                        Gross Sales
                                                    </p>
                                                    <p className="mt-1 font-semibold text-[#401047]">
                                                        {formatCurrency(order.sellerGross)}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-xs text-[#77718B]">
                                                        Your Earnings
                                                    </p>
                                                    <p className="mt-1 text-lg font-bold text-[#59349A]">
                                                        {formatCurrency(order.sellerEarnings)}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedOrder(
                                                            isExpanded ? null : order._id
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA]"
                                                >
                                                    {isExpanded ? "Hide Details" : "View Details"}
                                                    <ArrowRight
                                                        size={15}
                                                        className={`transition-transform ${isExpanded ? "rotate-90" : ""}`}
                                                    />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Expanded Order Details */}
                                        {isExpanded && (
                                            <div className="mt-6 rounded-xl border border-[#E8CFF0] bg-[#FDFBFE] p-4">
                                                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                                    <h3 className="font-bold text-[#401047]">
                                                        Purchased Products
                                                    </h3>

                                                    <span className="text-xs text-[#77718B]">
                                                        Payment: {order.paymentStatus}
                                                    </span>
                                                </div>

                                                <div className="space-y-3">
                                                    {items.map((item, itemIndex) => (
                                                        <div
                                                            key={`${item.productId}-${itemIndex}`}
                                                            className="flex flex-col gap-3 rounded-xl border border-[#EEE5F0] bg-white p-3 sm:flex-row sm:items-center"
                                                        >
                                                            <img
                                                                src={item.thumbnail || "/placeholder.png"}
                                                                alt={item.name}
                                                                className="h-16 w-16 rounded-lg border border-[#E8DDF0] object-cover"
                                                            />

                                                            <div className="min-w-0 flex-1">
                                                                <h4 className="font-semibold text-[#401047]">
                                                                    {item.name}
                                                                </h4>

                                                                <p className="mt-1 text-xs text-[#77718B]">
                                                                    {item.category} · {item.fileType} · {item.fileSize}
                                                                </p>

                                                                <p className="mt-1 text-xs text-[#77718B]">
                                                                    Quantity: {item.quantity}
                                                                </p>
                                                            </div>

                                                            <p className="font-bold text-[#59349A]">
                                                                {formatCurrency(item.price * item.quantity)}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="mt-5 flex flex-col gap-2 border-t border-[#E8DDF0] pt-4 text-sm sm:ml-auto sm:max-w-xs">
                                                    <div className="flex justify-between text-[#77718B]">
                                                        <span>Gross Sales</span>
                                                        <span>{formatCurrency(order.sellerGross)}</span>
                                                    </div>

                                                    <div className="flex justify-between text-[#77718B]">
                                                        <span>Platform Commission (10%)</span>
                                                        <span>
                                                            {formatCurrency(order.sellerGross - order.sellerEarnings)}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between border-t border-[#E8DDF0] pt-3 font-bold text-[#59349A]">
                                                        <span>Your Earnings (90%)</span>
                                                        <span>{formatCurrency(order.sellerEarnings)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <PaginationBar
                                page={pagination.currentPage}
                                totalPages={pagination.totalPages}
                                onPageChange={(nextPage) => fetchOrders(nextPage)}
                                disabled={loading}
                                className="mt-4 border-t border-[#E8DDF0] pt-5"
                            />
                        )}
                    </>
                )}
            </SectionCard>

            {/* Commission Note */}
            <div className="flex items-start gap-3 rounded-3xl border border-[#E8CFF0] bg-white p-4">
                <Clock size={19} className="mt-0.5 shrink-0 text-[#59349A]" />
                <p className="text-xs leading-6 text-[#77718B]">
                    <span className="font-semibold text-[#401047]">
                        Earnings information:
                    </span>{" "}
                    Your earnings are calculated as 90% of the gross sales from your products. The platform retains a 10% commission. Only paid orders are included.
                </p>
            </div>
        </DashboardShell>
    );
}
