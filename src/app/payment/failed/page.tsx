import type { Metadata } from "next";
import PaymentStatus from "../PaymentStatus";

export const metadata: Metadata = {
    title: "Payment Failed | PixelMart",
    description:
        "Your PixelMart payment could not be completed. Nothing has been charged — try again or continue browsing products.",
    robots: { index: false },
};

export default function PaymentFailedPage() {
    return <PaymentStatus variant="failed" />;
}
