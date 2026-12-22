"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    RotateCcw,
    ShoppingBag,
    XCircle,
} from "lucide-react";

type Variant = "failed" | "cancelled";

const content: Record<
    Variant,
    {
        title: string;
        message: string;
        detail: string;
        refLabel: string;
        tryAgainLabel: string;
        iconClass: string;
    }
> = {
    failed: {
        title: "Payment Failed",
        message:
            "We couldn't complete your payment. No money has been charged — please check your card details and try again.",
        detail:
            "If the problem keeps happening, your bank may be declining the transaction. You can also try a different card at checkout.",
        refLabel: "Payment session",
        tryAgainLabel: "Try Again",
        iconClass: "bg-red-100 text-red-600",
    },
    cancelled: {
        title: "Payment Cancelled",
        message:
            "You cancelled the checkout before the payment was processed. Nothing was charged.",
        detail:
            "Your order was not placed, but you can pick up right where you left off — or keep browsing the marketplace.",
        refLabel: "Order reference",
        tryAgainLabel: "Try Again",
        iconClass: "bg-amber-100 text-amber-600",
    },
};

function PaymentStatusBody({ variant }: { variant: Variant }) {
    const searchParams = useSearchParams();

    const sessionId = searchParams.get("session_id");
    const orderId = searchParams.get("order_id");
    const reference = orderId || sessionId;

    const copy = content[variant];

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3] px-5 py-12">
            <motion.div
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-xl rounded-3xl border border-[#E8CFF0] bg-white p-8 text-center shadow-xl md:p-12"
            >
                <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${copy.iconClass}`}
                >
                    <XCircle size={42} />
                </motion.div>

                <h1 className="mt-7 text-3xl font-extrabold text-[#401047]">
                    {copy.title}
                </h1>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#77718B]">
                    {copy.message}
                </p>

                {reference ? (
                    <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-[#FDF5F3] px-4 py-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#77718B]">
                            {copy.refLabel}
                        </p>
                        <p className="mt-1 truncate font-mono text-sm font-semibold text-[#59349A]">
                            {reference}
                        </p>
                    </div>
                ) : (
                    <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-[#FDF5F3] px-4 py-3">
                        <p className="text-xs leading-5 text-[#77718B]">
                            No payment reference was found — that&apos;s
                            okay, you can still continue shopping.
                        </p>
                    </div>
                )}

                <div className="mt-6 rounded-2xl border border-[#E8CFF0] p-5 text-left">
                    <p className="text-sm font-bold text-[#401047]">
                        What&apos;s next?
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[#77718B]">
                        {copy.detail}
                    </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                    <Link
                        href="/checkout"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#59349A]"
                    >
                        <RotateCcw size={17} />
                        {copy.tryAgainLabel}
                    </Link>

                    <Link
                        href="/products"
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] px-6 py-4 text-sm font-semibold text-[#59349A] transition hover:bg-[#FDF5F3]"
                    >
                        <ShoppingBag size={17} />
                        Browse Products
                    </Link>
                </div>

                <Link
                    href="/"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#77718B] transition-colors hover:text-[#59349A]"
                >
                    <ArrowLeft size={14} />
                    Return to PixelMart
                </Link>
            </motion.div>
        </main>
    );
}

export default function PaymentStatus({ variant }: { variant: Variant }) {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3] px-5 py-12">
                    <div className="h-20 w-20 animate-pulse rounded-full bg-[#E8CFF0]" />
                </main>
            }
        >
            <PaymentStatusBody variant={variant} />
        </Suspense>
    );
}
