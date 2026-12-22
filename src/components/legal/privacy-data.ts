import type { LegalSection } from "./types";

export type { LegalSection };

export const privacySections: LegalSection[] = [
    {
        id: "information-we-collect",
        heading: "1. Information We Collect",
        paragraphs: [
            "We collect information you provide directly to us, information generated as you use the marketplace, and limited technical data required to keep PixelMart running securely.",
        ],
        bullets: [
            "Account information: your name, email address, profile photo URL, and role (buyer, seller, or admin) when you register.",
            "Seller information: your store name, store description, and application details when you apply to sell.",
            "Transaction information: the products you purchase or sell, order totals, and order status. Card details themselves are never stored on PixelMart servers.",
            "Content you create: product listings, descriptions, previews, reviews, and messages you send through our contact form.",
            "Technical data: browser type, device information, IP address, and pages visited, used for security and to improve the marketplace.",
        ],
    },
    {
        id: "how-we-use",
        heading: "2. How We Use Your Information",
        paragraphs: [
            "We use your data to operate PixelMart — nothing more exotic than that.",
        ],
        bullets: [
            "Create and manage your account, and verify your role-based access.",
            "Process orders, deliver downloads, and calculate seller earnings.",
            "Send transactional emails such as order confirmations and account notifications.",
            "Detect fraud, spam, and abuse, and keep the marketplace secure.",
            "Improve products, features, and the overall buying and selling experience.",
        ],
    },
    {
        id: "cookies",
        heading: "3. Cookies & Similar Technologies",
        paragraphs: [
            "PixelMart uses cookies and similar technologies to keep you signed in and to remember your preferences. Essential cookies are required for authentication and shopping behaviour — the marketplace cannot function without them.",
            "Where analytics cookies are used, they help us understand aggregate usage (which pages are popular, where errors occur) so we can improve the product. You can control cookies through your browser settings; blocking essential cookies may prevent you from signing in or completing purchases.",
        ],
    },
    {
        id: "payments",
        heading: "4. Payments Powered by Stripe",
        paragraphs: [
            "All payments on PixelMart are processed by Stripe, a PCI-DSS compliant payment provider. When you check out, your card information is transmitted directly to Stripe — PixelMart never sees, stores, or has access to your full card number, CVC, or expiry date.",
            "We receive only the information needed to fulfil your order: the payment status, the amount, and a Stripe session reference. Stripe's use of your payment information is governed by its own privacy policy, available at stripe.com/privacy.",
        ],
    },
    {
        id: "third-parties",
        heading: "5. Third-Party Services",
        paragraphs: [
            "PixelMart works with a small set of trusted providers that process data on our behalf or enable core features.",
        ],
        bullets: [
            "Stripe — payment processing and fraud prevention.",
            "MongoDB — secure storage of account, product, and order data.",
            "Better Auth & Google Sign-In — authentication when you use social login.",
            "Image hosting providers — for profile photos and product previews you upload as URLs.",
            "We do not sell your personal information to anyone, ever.",
        ],
    },
    {
        id: "retention-security",
        heading: "6. Data Retention & Security",
        paragraphs: [
            "We keep account data for as long as your account is active, and for a reasonable period afterwards where required for legal, tax, or dispute-resolution purposes. You can request deletion of your account and associated personal data at any time (see Section 7).",
            "Data is protected in transit with HTTPS/TLS encryption, and access to production systems is restricted to authorized team members. No system is 100% secure, but we treat security as a product feature, not an afterthought.",
        ],
    },
    {
        id: "your-rights",
        heading: "7. Your Rights",
        paragraphs: [
            "Depending on where you live, you may have some or all of the following rights regarding your personal data.",
        ],
        bullets: [
            "Access: request a copy of the data we hold about you.",
            "Correction: update inaccurate or incomplete information through your profile.",
            "Deletion: request that we delete your account and personal data.",
            "Objection or restriction: ask us to limit certain processing of your data.",
            "Portability: receive your data in a structured, machine-readable format.",
            "To exercise any of these rights, contact us at support@pixelmart.com — we respond within 30 days.",
        ],
    },
    {
        id: "children",
        heading: "8. Children's Privacy",
        paragraphs: [
            "PixelMart is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us with data, contact us and we will delete it promptly.",
        ],
    },
    {
        id: "changes",
        heading: "9. Changes to This Policy",
        paragraphs: [
            "We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. Material changes will be announced on this page with an updated 'Last updated' date. Continued use of PixelMart after changes means you accept the revised policy.",
        ],
    },
    {
        id: "contact",
        heading: "10. Contact Us",
        paragraphs: [
            "Questions about this Privacy Policy or your data? Reach out to our team at support@pixelmart.com or through the contact form on our website. We're happy to help.",
        ],
    },
];
