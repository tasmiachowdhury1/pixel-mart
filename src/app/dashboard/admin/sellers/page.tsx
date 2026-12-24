"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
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
import toast from "react-hot-toast";
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    StatCard,
    SectionCard,
    LoadingBlock,
    ErrorBanner,
    EmptyState,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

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

    useEffect(
        () => defer(() => fetchApplications()),
        []
    );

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
        <DashboardShell>
            <DashboardHeader
                eyebrow="Marketplace Administration"
                title="Seller Applications"
                description="Review applications and decide who can become a seller."
                icon={ShieldCheck}
                backHref="/dashboard/admin"
                backLabel="Back to Dashboard"
                badge={
                    <RoleBadge
                        label="Pending Review"
                        sublabel={`${applications.length} in queue`}
                        icon={Clock}
                    />
                }
                actions={
                    <button
                        onClick={fetchApplications}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                }
            />

            {/* Summary */}
            <div className="grid gap-5 sm:grid-cols-2">
                <StatCard
                    title="Pending Applications"
                    value={applications.length}
                    icon={Clock}
                    color="#B88632"
                    index={0}
                />

                <StatCard
                    title="Awaiting Your Review"
                    value={applications.length}
                    icon={ShieldCheck}
                    color="#59349A"
                    index={1}
                />
            </div>

            {/* Application List */}
            <SectionCard
                title="Applications to Review"
                icon={Store}
                delay={0.2}
                action={
                    <span className="rounded-full border border-[#E8CFF0] bg-[#FDF5F3] px-3 py-1 text-xs font-semibold text-[#59349A]">
                        {applications.length} Pending
                    </span>
                }
            >
                    {loading ? (
                        <LoadingBlock label="Loading applications…" />
                    ) : error ? (
                        <ErrorBanner
                            message={`Unable to load applications — ${error}`}
                            onRetry={fetchApplications}
                        />
                    ) : applications.length === 0 ? (
                        <EmptyState
                            icon={Store}
                            title="No Pending Applications"
                            description="You're all caught up! New seller applications will appear here."
                        />
                    ) : (
                        <div className="grid gap-6">
                            {applications.map((application, index) => (
                                <motion.div
                                    key={application._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.08 }}
                                    className="overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white shadow-sm transition-shadow hover:shadow-lg"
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

                                            <p className="mt-3 text-sm leading-7 text-[#77718B]">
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
                                                    className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-12px_rgba(64,16,71,0.8)] transition hover:-translate-y-0.5 hover:bg-[#59349A] disabled:opacity-50"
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
            </SectionCard>
        </DashboardShell>
    );
}