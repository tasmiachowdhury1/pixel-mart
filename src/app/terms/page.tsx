import type { Metadata } from "next";
import LegalContent from "@/components/legal/LegalContent";
import { termsSections } from "@/components/legal/terms-data";

export const metadata: Metadata = {
    title: "Terms & Conditions | PixelMart",
    description:
        "The terms that govern your use of PixelMart — accounts, seller obligations, product licensing, refunds, prohibited conduct, liability, and governing law.",
};

export default function TermsPage() {
    return (
        <LegalContent
            eyebrow="Terms & Conditions"
            title="The Rules of the Marketplace."
            intro="These Terms & Conditions govern your use of PixelMart as a buyer, seller, or visitor. Read them once — they explain what you can expect from us, and what we expect from you."
            lastUpdated="Last updated: December 1, 2026"
            sections={termsSections}
            related={{ href: "/privacy-policy", label: "Privacy Policy" }}
        />
    );
}
