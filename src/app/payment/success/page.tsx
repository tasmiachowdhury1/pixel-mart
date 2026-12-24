"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    CheckCircle2,
    ShoppingBag,
    LayoutDashboard,
    Loader2,
    AlertCircle,
} from "lucide-react";
import { defer } from "@/lib/defer";

export default function PaymentSuccessPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [verified, setVerified] = useState(false);
    const [message, setMessage] = useState(
        "Verifying your payment..."
    );

    const sessionId = searchParams.get("session_id");

    useEffect(() => {
        if (!sessionId) {
            defer(() => {
                setMessage("Payment session was not found.");
                setLoading(false);
            });
            return;
        }

        const verifyPayment = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL
                    ?.trim()
                    .replace(/\/+$/, "");

                if (!apiUrl) {
                    throw new Error("API URL is missing.");
                }

                const response = await fetch(
                    `${apiUrl}/api/orders/verify-payment?session_id=${encodeURIComponent(sessionId)}`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success || !result.paid) {
                    throw new Error(
                        result.message ||
                        "We could not verify your payment yet."
                    );
                }

                setVerified(true);
                setMessage("Your payment was verified successfully!");
            } catch (error) {
                setMessage(
                    error instanceof Error
                        ? error.message
                        : "Unable to verify your payment."
                );
            } finally {
                setLoading(false);
            }
        };

        verifyPayment();
    }, [sessionId]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3] px-5 py-12">
            <motion.div
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-xl rounded-3xl border border-[#E8CFF0] bg-white p-8 text-center shadow-xl md:p-12"
            >
                {loading ? (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8CFF0] text-[#59349A]">
                        <Loader2 size={38} className="animate-spin" />
                    </div>
                ) : verified ? (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <CheckCircle2 size={42} />
                    </div>
                ) : (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                        <AlertCircle size={42} />
                    </div>
                )}

                <h1 className="mt-7 text-3xl font-extrabold text-[#401047]">
                    {loading
                        ? "Verifying Payment"
                        : verified
                            ? "Payment Successful!"
                            : "Payment Verification Pending"}
                </h1>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#77718B]">
                    {message}
                </p>

                {verified && (
                    <div className="mt-8 rounded-2xl bg-[#FDF5F3] p-5 text-left">
                        <p className="text-sm font-bold text-[#401047]">
                            What&apos;s next?
                        </p>
                        <p className="mt-2 text-xs leading-6 text-[#77718B]">
                            Your purchase will be available in your buyer
                            dashboard. You can view your orders and access
                            your purchased digital products there.
                        </p>
                    </div>
                )}

                <div className="mt-8 flex flex-col gap-3">
                    {verified ? (
                        <>
                            <Link
                                href="/dashboard/buyer"
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#59349A]"
                            >
                                <LayoutDashboard size={18} />
                                Go to Buyer Dashboard
                            </Link>

                            <Link
                                href="/products"
                                className="flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] px-6 py-4 text-sm font-semibold text-[#59349A] transition hover:bg-[#FDF5F3]"
                            >
                                <ShoppingBag size={18} />
                                Continue Shopping
                            </Link>
                        </>
                    ) : !loading ? (
                        <button
                            onClick={() => router.refresh()}
                            className="rounded-xl bg-[#401047] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#59349A]"
                        >
                            Try Again
                        </button>
                    ) : null}
                </div>
            </motion.div>
        </main>
    );
}