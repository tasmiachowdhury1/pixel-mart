import type { Metadata } from "next";
import LegalContent from "@/components/legal/LegalContent";
import { privacySections } from "@/components/legal/privacy-data";

export const metadata: Metadata = {
    title: "Privacy Policy | PixelMart",
    description:
        "Learn what information PixelMart collects, how we use it, how Stripe payments and cookies work, and the rights you have over your data.",
};

export default function PrivacyPolicyPage() {
    return (
        <LegalContent
            eyebrow="Privacy Policy"
            title="Your Data, Your Rights."
            intro="This Privacy Policy explains how PixelMart collects, uses, and protects your information when you use our digital product marketplace. We keep it as plain as we can — no legal fog."
            lastUpdated="Last updated: December 1, 2026"
            sections={privacySections}
            related={{ href: "/terms", label: "Terms & Conditions" }}
        />
    );
}
