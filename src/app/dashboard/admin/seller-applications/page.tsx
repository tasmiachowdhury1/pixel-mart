"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Store,
    CheckCircle2,
    XCircle,
    Clock,
    Loader2,
    UserRound,
    Mail,
    CalendarDays,
    ShieldCheck,
    RefreshCw,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

interface SellerApplication {
    _id: string;
    name: string;
    email: string;
    image?: string;
    sellerApplication: {
        storeName: string;
        storeDescription: string;
        status: "pending" | "approved" | "rejected";
        submittedAt: string;
    };
}

export default function SellerApplicationsPage() {
    const [applications, setApplications] = useState<SellerApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processingId, setProcessingId] = useState<string | null>(null);
    const [rejectingId, setRejectingId] = useState<string | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const apiUrl = process.env.NEXT_PUBLIC_API_URL;

            const response = await fetch(
                `${apiUrl}/api/admin/seller-applications`,
                {
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load seller applications."
                );
            }

            setApplications(result.data || []);
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleApprove = async (userId: string) => {
        try {
            setProcessingId(userId);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL;

            const response = await fetch(
                `${apiUrl}/api/admin/seller-applications/${userId}/approve`,
                {
                    method: "PATCH",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to approve application."
                );
            }

            setApplications((previous) =>
                previous.filter((application) => application._id !== userId)
            );

            toast.success("Seller application approved successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setProcessingId(null);
        }
    };

    const handleReject = async (userId: string) => {
        if (rejectionReason.trim().length < 5) {
            toast.error("Please enter at least 5 characters.");
            return;
        }

        try {
            setProcessingId(userId);

            const apiUrl = process.env.NEXT_PUBLIC_API_URL;

            const response = await fetch(
                `${apiUrl}/api/admin/seller-applications/${userId}/reject`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        rejectionReason: rejectionReason.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to reject application."
                );
            }

            setApplications((previous) =>
                previous.filter((application) => application._id !== userId)
            );

            setRejectingId(null);
            setRejectionReason("");

            toast.success("Seller application rejected.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setProcessingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 md:px-8">
            <div className="mx-auto max-w-7xl space-y-8">

                {/* Header */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/dashboard/admin"
                            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A] transition hover:gap-3"
                        >
                            <ArrowLeft size={17} />
                            Back to Dashboard
                        </Link>

                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#59349A]">
                            Marketplace Administration
                        </p>

                        <h1 className="text-3xl font-bold text-[#401047] md:text-4xl">
                            Seller Applications
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            Review applications and decide who can become a seller.
                        </p>
                    </div>

                    <button
                        onClick={fetchApplications}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F5F0FA] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary */}
                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#77718B]">
                                    Pending Applications
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#401047]">
                                    {applications.length}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9A94A]/15 text-[#B88632]">
                                <Clock size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#77718B]">
                                    Awaiting Your Review
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#401047]">
                                    {applications.length}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#59349A]/10 text-[#59349A]">
                                <ShieldCheck size={23} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Application List */}
                <div>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#401047]">
                            Applications to Review
                        </h2>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#59349A]">
                            {applications.length} Pending
                        </span>
                    </div>

                    {loading ? (
                        <div className="flex min-h-[300px] items-center justify-center">
                            <Loader2
                                size={36}
                                className="animate-spin text-[#59349A]"
                            />
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                            <XCircle
                                size={35}
                                className="mx-auto text-red-500"
                            />
                            <p className="mt-3 font-semibold text-[#401047]">
                                Unable to load applications
                            </p>
                            <p className="mt-2 text-sm text-red-500">
                                {error}
                            </p>
                            <button
                                onClick={fetchApplications}
                                className="mt-5 rounded-xl bg-[#59349A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#48277F]"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="rounded-2xl border border-[#E8CFF0] bg-white px-6 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F0FA] text-[#59349A]">
                                <Store size={30} />
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-[#401047]">
                                No Pending Applications
                            </h3>

                            <p className="mt-2 text-sm text-[#77718B]">
                                You're all caught up! New seller applications
                                will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {applications.map((application, index) => (
                                <motion.div
                                    key={application._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.08 }}
                                    className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm"
                                >
                                    <div className="p-6 md:p-8">
                                        {/* Applicant */}
                                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                                            <div className="flex items-center gap-4">
                                                {application.image ? (
                                                    <img
                                                        src={application.image}
                                                        alt={application.name}
                                                        className="h-14 w-14 rounded-full border-2 border-[#E8CFF0] object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F0FA] text-[#59349A]">
                                                        <UserRound size={25} />
                                                    </div>
                                                )}

                                                <div>
                                                    <h3 className="text-lg font-bold text-[#401047]">
                                                        {application.name}
                                                    </h3>

                                                    <p className="mt-1 flex items-center gap-2 text-sm text-[#77718B]">
                                                        <Mail size={14} />
                                                        {application.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#D9A94A]/15 px-3 py-1.5 text-xs font-semibold text-[#9B7025]">
                                                <Clock size={14} />
                                                Pending Review
                                            </span>
                                        </div>

                                        {/* Store Details */}
                                        <div className="mt-7 rounded-xl bg-[#FDF5F3] p-5">
                                            <div className="flex items-center gap-2">
                                                <Store
                                                    size={19}
                                                    className="text-[#59349A]"
                                                />
                                                <h4 className="font-bold text-[#401047]">
                                                    {application.sellerApplication.storeName}
                                                </h4>
                                            </div>

                                            <p className="mt-3 text-sm leading-7 text-[#62566F]">
                                                {application.sellerApplication.storeDescription}
                                            </p>

                                            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#77718B]">
                                                <CalendarDays size={14} />
                                                Submitted:{" "}
                                                {new Date(
                                                    application.sellerApplication.submittedAt
                                                ).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "long",
                                                    day: "numeric",
                                                })}
                                            </div>
                                        </div>

                                        {/* Rejection Form */}
                                        {rejectingId === application._id && (
                                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50/50 p-5">
                                                <label
                                                    htmlFor={`reason-${application._id}`}
                                                    className="text-sm font-semibold text-[#401047]"
                                                >
                                                    Reason for rejection
                                                </label>

                                                <textarea
                                                    id={`reason-${application._id}`}
                                                    value={rejectionReason}
                                                    onChange={(e) =>
                                                        setRejectionReason(
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Explain why this application is being rejected..."
                                                    rows={3}
                                                    maxLength={500}
                                                    className="mt-3 w-full resize-none rounded-xl border border-[#E8CFF0] bg-white p-4 text-sm text-[#401047] outline-none transition focus:border-[#59349A] focus:ring-2 focus:ring-[#59349A]/10"
                                                />

                                                <p className="mt-1 text-right text-xs text-[#77718B]">
                                                    {rejectionReason.length}/500
                                                </p>

                                                <div className="mt-4 flex flex-wrap justify-end gap-3">
                                                    <button
                                                        onClick={() => {
                                                            setRejectingId(null);
                                                            setRejectionReason("");
                                                        }}
                                                        disabled={processingId === application._id}
                                                        className="rounded-xl border border-[#E8CFF0] bg-white px-5 py-2.5 text-sm font-semibold text-[#62566F] transition hover:bg-[#F5F0FA]"
                                                    >
                                                        Cancel
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleReject(application._id)
                                                        }
                                                        disabled={processingId === application._id}
                                                        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                                                    >
                                                        {processingId === application._id ? (
                                                            <Loader2 size={16} className="animate-spin" />
                                                        ) : (
                                                            <XCircle size={16} />
                                                        )}
                                                        Confirm Rejection
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        {rejectingId !== application._id && (
                                            <div className="mt-6 flex flex-wrap justify-end gap-3">
                                                <button
                                                    onClick={() => {
                                                        setRejectingId(application._id);
                                                        setRejectionReason("");
                                                    }}
                                                    disabled={processingId === application._id}
                                                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                                >
                                                    <XCircle size={17} />
                                                    Reject
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleApprove(application._id)
                                                    }
                                                    disabled={processingId === application._id}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#48277F] disabled:opacity-50"
                                                >
                                                    {processingId === application._id ? (
                                                        <Loader2
                                                            size={17}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <CheckCircle2 size={17} />
                                                    )}
                                                    Approve Application
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}