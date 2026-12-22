import type { Metadata } from "next";
import PaymentStatus from "../PaymentStatus";

export const metadata: Metadata = {
    title: "Payment Cancelled | PixelMart",
    description:
        "You cancelled your PixelMart checkout. Nothing has been charged — retry checkout or continue browsing products.",
    robots: { index: false },
};

export default function PaymentCancelledPage() {
    return <PaymentStatus variant="cancelled" />;
}
