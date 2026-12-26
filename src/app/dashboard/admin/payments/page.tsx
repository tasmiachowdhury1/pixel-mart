
"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    CreditCard,
    CheckCircle2,
    XCircle,
    Clock,
    RefreshCw,
    Eye,
    X,
    Filter,
    CircleDollarSign,
    CalendarDays,
    UserRound,
    Zap,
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

interface Payment {
    transactionId?: string;
    stripeSessionId?: string;
    orderId?: string;
    buyer: {
        name?: string;
        email?: string;
    };
    gateway?: string;
    amount?: number;
    currency?: string;
    paymentStatus?: string;
    date?: string;
}

type PaymentStatus = "all" | "pending" | "paid" | "failed" | "expired";

const statusOptions: { label: string; value: PaymentStatus }[] = [
    { label: "All Payments", value: "all" },
    { label: "Paid", value: "paid" },
    { label: "Pending", value: "pending" },
    { label: "Failed", value: "failed" },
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
        // A non-ISO string ("US$", "dollars") makes Intl throw RangeError
        // during render and would blank the payments page.
        return `${value.toFixed(2)} ${code}`;
    }
}

function StatusBadge({ status }: { status?: string }) {
    const key = (status || "pending").toLowerCase();

    const styles: Record<string, string> = {
        paid: "bg-[#E8F5EE] text-[#27866A] border-[#C4E4D2]",
        pending: "bg-[#FFF5E5] text-[#B88632] border-[#F2D9A9]",
        failed: "bg-[#FCEBEC] text-[#C34F5A] border-[#F2C9CD]",
        expired: "bg-[#F1EFF3] text-[#77718B] border-[#E4DEE8]",
    };

    const icons: Record<string, typeof CheckCircle2> = {
        paid: CheckCircle2,
        pending: Clock,
        failed: XCircle,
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

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const [status, setStatus] = useState<PaymentStatus>("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedPayment, setSelectedPayment] =
        useState<Payment | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const fetchPayments = useCallback(async () => {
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
                `/api/backend/admin/payments?${params.toString()}`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to fetch payments.");
            }

            setPayments(result.payments || []);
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
        () => defer(() => fetchPayments()),
        [fetchPayments, refreshKey]
    );

    const changeStatus = (next: PaymentStatus) => {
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
                title="Payment Management"
                description="Audit every Stripe transaction flowing through the marketplace."
                icon={CreditCard}
                backHref="/dashboard/admin"
                backLabel="Back to Dashboard"
                badge={
                    <RoleBadge
                        label="Payments"
                        sublabel={`${total} transactions`}
                        icon={CircleDollarSign}
                    />
                }
            />

            {/* Filters */}
            <section className="rounded-3xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#401047]">
                            Transactions
                        </h2>
                        <p className="mt-1 text-sm text-[#77718B]">
                            Search by transaction id, Stripe session or order
                            id.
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
                        placeholder="Search transaction, session or order id..."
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
                            {payments.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-bold text-[#401047]">
                            {total}
                        </span>{" "}
                        payments
                    </p>

                    <span className="text-xs font-medium text-[#A093A8]">
                        Page {page} of {Math.max(1, totalPages)}
                    </span>
                </div>
            </section>

            {/* Payment List */}
            <section className="space-y-4">
                {loading ? (
                    <LoadingBlock label="Loading payments..." />
                ) : error ? (
                    <ErrorBanner
                        message={`Unable to load payments — ${error}`}
                        onRetry={() => setRefreshKey((key) => key + 1)}
                    />
                ) : payments.length === 0 ? (
                    <EmptyState
                        icon={CreditCard}
                        title="No payments found"
                        description={
                            search
                                ? "Try a different search term."
                                : `There are no ${status === "all" ? "" : status
                                } payments to display right now.`
                        }
                    />
                ) : (
                    <AnimatePresence mode="popLayout">
                        {payments.map((payment, index) => (
                            <motion.article
                                key={`${payment.transactionId ||
                                    payment.stripeSessionId ||
                                    index
                                    }`}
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
                                            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#59349A]">
                                                <Zap size={14} />
                                                {(
                                                    payment.transactionId ||
                                                    payment.stripeSessionId ||
                                                    "—"
                                                ).slice(0, 24)}
                                                ...
                                            </span>

                                            <StatusBadge
                                                status={payment.paymentStatus}
                                            />
                                        </div>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#77718B]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <UserRound size={15} />
                                                {payment.buyer?.name ||
                                                    payment.buyer?.email ||
                                                    "Unknown buyer"}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <CalendarDays size={15} />
                                                {formatDate(payment.date)}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <CreditCard size={15} />
                                                {(payment.gateway || "stripe").toUpperCase()}
                                            </span>
                                        </div>

                                        <p className="mt-2 truncate font-mono text-xs text-[#A093A8]">
                                            Order: {payment.orderId || "—"}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-4">
                                        <p className="text-lg font-extrabold text-[#401047]">
                                            {formatAmount(
                                                payment.amount,
                                                payment.currency
                                            )}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedPayment(payment)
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

            {/* Payment Details Modal */}
            <AnimatePresence>
                {selectedPayment && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#211329]/60 p-4 backdrop-blur-sm"
                        onClick={() => setSelectedPayment(null)}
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
                                    Payment Details
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => setSelectedPayment(null)}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EAFB] text-[#59349A] transition hover:bg-[#E8CFF0]"
                                    aria-label="Close payment details"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="space-y-5 p-5 sm:p-6">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <StatusBadge
                                        status={selectedPayment.paymentStatus}
                                    />
                                    <span className="text-lg font-extrabold text-[#401047]">
                                        {formatAmount(
                                            selectedPayment.amount,
                                            selectedPayment.currency
                                        )}
                                    </span>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl bg-[#FDF5F3] p-4 sm:col-span-2">
                                        <p className="text-xs text-[#77718B]">
                                            Transaction id
                                        </p>
                                        <p className="mt-1 break-all font-mono text-sm font-semibold text-[#401047]">
                                            {selectedPayment.transactionId ||
                                                selectedPayment.stripeSessionId ||
                                                "Not available"}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Order id
                                        </p>
                                        <p className="mt-1 break-all font-mono text-sm font-semibold text-[#401047]">
                                            {selectedPayment.orderId || "—"}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Gateway
                                        </p>
                                        <p className="mt-1 text-sm font-semibold uppercase text-[#401047]">
                                            {selectedPayment.gateway || "stripe"}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Buyer
                                        </p>
                                        <p className="mt-1 break-all text-sm font-semibold text-[#401047]">
                                            {selectedPayment.buyer?.name ||
                                                "Not available"}
                                        </p>
                                        <p className="mt-0.5 break-all text-xs text-[#77718B]">
                                            {selectedPayment.buyer?.email || ""}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-[#FDF5F3] p-4">
                                        <p className="text-xs text-[#77718B]">
                                            Date
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-[#401047]">
                                            {formatDate(selectedPayment.date)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardShell>
    );
}
