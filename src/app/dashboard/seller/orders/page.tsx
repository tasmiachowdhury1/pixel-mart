"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    CircleDollarSign,
    Clock,
    Loader2,
    Package,
    RefreshCw,
    Search,
    ShoppingBag,
    UserRound,
    Wallet,
    XCircle,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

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
                `${API_URL}/api/sellers/my-orders?page=${page}&limit=10`,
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

    useEffect(() => {
        fetchOrders(1);
    }, [fetchOrders]);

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
        },
        {
            label: "Units Sold",
            value: summary.totalSales,
            icon: Package,
            description: "Total products sold",
        },
        {
            label: "Gross Sales",
            value: formatCurrency(summary.grossEarnings),
            icon: CircleDollarSign,
            description: "Before platform commission",
        },
        {
            label: "Your Earnings",
            value: formatCurrency(summary.totalEarnings),
            icon: Wallet,
            description: "After 10% platform commission",
        },
    ];

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/dashboard/seller"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#77718B] transition hover:text-[#59349A]"
                        >
                            <ArrowLeft size={16} />
                            Back to Dashboard
                        </Link>

                        <h1 className="text-3xl font-bold text-[#401047] sm:text-4xl">
                            Customer Orders
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Track purchases containing your digital products and monitor your earnings.
                        </p>
                    </div>

                    <button
                        onClick={() => fetchOrders(pagination.currentPage, true)}
                        disabled={loading || refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F7EDFA] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card, index) => {
                        const Icon = card.icon;

                        return (
                            <motion.div
                                key={card.label}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="rounded-xl bg-[#F3EAF8] p-3 text-[#59349A]">
                                        <Icon size={21} />
                                    </div>
                                </div>

                                <p className="text-sm font-medium text-[#77718B]">
                                    {card.label}
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-[#401047]">
                                    {card.value}
                                </h2>

                                <p className="mt-2 text-xs text-[#77718B]">
                                    {card.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Orders Section */}
                <div className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-[#E8DDF0] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-[#401047]">
                                All Orders
                            </h2>
                            <p className="mt-1 text-sm text-[#77718B]">
                                {pagination.totalOrders} paid orders found
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9990A5]"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search buyer, product or order..."
                                className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDFBFE] py-3 pl-10 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A49AAD] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/10"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-24">
                            <Loader2 size={35} className="animate-spin text-[#59349A]" />
                            <p className="mt-4 text-sm text-[#77718B]">
                                Loading your orders...
                            </p>
                        </div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
                            <div className="mb-5 rounded-2xl bg-[#F3EAF8] p-5 text-[#59349A]">
                                <ShoppingBag size={35} />
                            </div>

                            <h3 className="text-xl font-bold text-[#401047]">
                                {search ? "No matching orders" : "No orders yet"}
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-[#77718B]">
                                {search
                                    ? "Try searching with another buyer name, email, product name or order ID."
                                    : "When customers purchase your approved products, their paid orders will appear here."}
                            </p>

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="mt-5 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277E]"
                                >
                                    Clear Search
                                </button>
                            )}

                            {!search && (
                                <Link
                                    href="/dashboard/seller/products"
                                    className="mt-5 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277E]"
                                >
                                    View My Products
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-[#F0E8F2]">
                                {filteredOrders.map((order, index) => {
                                    const isExpanded = selectedOrder === order._id;

                                    return (
                                        <motion.div
                                            key={order._id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.04 }}
                                            className="p-5 transition hover:bg-[#FDFBFE]"
                                        >
                                            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                                                {/* Order Information */}
                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-3 flex flex-wrap items-center gap-2">
                                                        <span className="rounded-lg bg-[#F3EAF8] px-3 py-1.5 text-xs font-bold text-[#59349A]">
                                                            #{order._id.slice(-8).toUpperCase()}
                                                        </span>

                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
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
                                                        {order.items.length} product type
                                                        {order.items.length !== 1 ? "s" : ""}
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
                                                        onClick={() =>
                                                            setSelectedOrder(
                                                                isExpanded ? null : order._id
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAF8]"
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
                                                        {order.items.map((item, itemIndex) => (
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
                                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E8DDF0] px-5 py-5 sm:flex-row">
                                    <p className="text-sm text-[#77718B]">
                                        Page {pagination.currentPage} of {pagination.totalPages}
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => fetchOrders(pagination.currentPage - 1)}
                                            disabled={pagination.currentPage <= 1 || loading}
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#E8CFF0] px-4 py-2.5 text-sm font-semibold text-[#59349A] transition hover:bg-[#F3EAF8] disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <ArrowLeft size={15} />
                                            Previous
                                        </button>

                                        <button
                                            onClick={() => fetchOrders(pagination.currentPage + 1)}
                                            disabled={
                                                pagination.currentPage >= pagination.totalPages ||
                                                loading
                                            }
                                            className="inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#48277E] disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Next
                                            <ArrowRight size={15} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Commission Note */}
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E8CFF0] bg-white p-4">
                    <Clock size={19} className="mt-0.5 shrink-0 text-[#59349A]" />
                    <p className="text-xs leading-6 text-[#77718B]">
                        <span className="font-semibold text-[#401047]">
                            Earnings information:
                        </span>{" "}
                        Your earnings are calculated as 90% of the gross sales from your products. The platform retains a 10% commission. Only paid orders are included.
                    </p>
                </div>
            </div>
        </div>
    );
}