import type { Metadata } from "next";
import UnauthorizedContent from "./UnauthorizedContent";

export const metadata: Metadata = {
    title: "Unauthorized | PixelMart",
    description:
        "You need to sign in to access this page. Log in to your PixelMart account or head back to the marketplace.",
    robots: { index: false },
};

export default function UnauthorizedPage() {
    return <UnauthorizedContent />;
}
