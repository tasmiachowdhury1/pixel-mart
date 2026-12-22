import type { LegalSection } from "./types";

export type { LegalSection };

export const termsSections: LegalSection[] = [
    {
        id: "acceptance",
        heading: "1. Acceptance of Terms",
        paragraphs: [
            "By creating an account on PixelMart, browsing the marketplace, or purchasing any product, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use PixelMart.",
        ],
    },
    {
        id: "eligibility",
        heading: "2. Accounts & Eligibility",
        paragraphs: [
            "You must be at least 13 years old to use PixelMart. When you register, you agree to provide accurate, current information and to keep it up to date.",
        ],
        bullets: [
            "You are responsible for maintaining the confidentiality of your password and for all activity under your account.",
            "One person may not maintain multiple accounts to manipulate reviews, pricing, or rankings.",
            "Notify us immediately at support@pixelmart.com if you suspect unauthorized use of your account.",
            "We may suspend or terminate accounts that provide false information or violate these terms.",
        ],
    },
    {
        id: "seller-obligations",
        heading: "3. Seller Obligations",
        paragraphs: [
            "Sellers are independent creators who use PixelMart to reach buyers. By listing products, you agree to the following.",
        ],
        bullets: [
            "You own or have the legal right to sell every product you list — no stolen, scraped, or unlicensed content.",
            "Listings must be accurate: correct descriptions, previews, pricing, and compatibility claims.",
            "You must not infringe trademarks, copyrights, or other intellectual property rights of third parties.",
            "You are responsible for responding to buyer questions and delivering support for your own products.",
            "PixelMart may review, reject, or remove any listing that violates these terms or our quality standards.",
            "Payouts are processed based on completed, verified orders; chargebacks or refunds may be deducted from future earnings.",
        ],
    },
    {
        id: "licensing-downloads",
        heading: "4. Product Licensing & Downloads",
        paragraphs: [
            "Unless a listing states otherwise, purchases on PixelMart grant you a non-exclusive, non-transferable license to use the product for personal and commercial projects.",
        ],
        bullets: [
            "You may use purchased products in your own projects, client work, and end products.",
            "You may NOT resell, redistribute, share, or re-license the raw files as-is, or include them in a competing marketplace or template bundle.",
            "Free or discounted products remain subject to the same redistribution restrictions.",
            "Downloads are available permanently through your buyer dashboard while your account remains in good standing.",
            "Products are provided 'as is' by their creators; review previews and descriptions before purchasing.",
        ],
    },
    {
        id: "payments-refunds",
        heading: "5. Payments & Refunds",
        paragraphs: [
            "All prices are displayed in USD and are charged at checkout through Stripe. By purchasing, you authorize Stripe to process the payment on PixelMart's behalf.",
            "Because digital products are delivered instantly, our refund policy is as follows:",
        ],
        bullets: [
            "Full refunds are available if a product is materially different from its listing and the seller cannot resolve the issue.",
            "Refund requests should be made through your buyer dashboard or by contacting support within 14 days of purchase.",
            "Refunds are not available for change of mind after a download has been accessed, or for products explicitly marked as final sale.",
            "Approved refunds are returned to the original payment method, typically within 5–10 business days.",
        ],
    },
    {
        id: "prohibited-conduct",
        heading: "6. Prohibited Conduct",
        paragraphs: [
            "PixelMart is a creative marketplace. The following are not allowed and may result in immediate suspension.",
        ],
        bullets: [
            "Uploading malware, or products that contain malicious code or unauthorized data collection.",
            "Fraudulent transactions, chargeback abuse, or payment manipulation.",
            "Harassment, hate speech, or abusive behaviour toward other users or our team.",
            "Scraping, crawling, or harvesting marketplace data without written permission.",
            "Attempting to bypass fees, move transactions off-platform, or manipulate reviews and ratings.",
            "Impersonating another person, brand, or PixelMart staff member.",
        ],
    },
    {
        id: "intellectual-property",
        heading: "7. PixelMart's Intellectual Property",
        paragraphs: [
            "The PixelMart name, logo, design, and marketplace software are owned by PixelMart and protected by intellectual property laws. You may not use our brand assets without prior written permission. Sellers retain ownership of the products they create.",
        ],
    },
    {
        id: "third-party",
        heading: "8. Third-Party Links & Services",
        paragraphs: [
            "Listings and pages may contain links to third-party websites or services we do not control. Those links are provided for convenience, and we are not responsible for the content, policies, or practices of any third-party site.",
        ],
    },
    {
        id: "termination",
        heading: "9. Suspension & Termination",
        paragraphs: [
            "You may close your account at any time from your profile settings. We may suspend or terminate accounts that violate these terms, create risk for other users, or are required by law. Where reasonably possible, we will notify you before taking action, and valid seller balances will still be paid out.",
        ],
    },
    {
        id: "disclaimer-liability",
        heading: "10. Disclaimers & Limitation of Liability",
        paragraphs: [
            "PixelMart is provided 'as is' and 'as available' without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. We do not guarantee that the marketplace will be uninterrupted, error-free, or that any product will meet your specific requirements.",
            "To the maximum extent permitted by law, PixelMart shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, or goodwill, arising from your use of the marketplace or any product purchased through it. Our total liability for any claim is limited to the amount you paid to PixelMart in the twelve months preceding the claim.",
        ],
    },
    {
        id: "governing-law",
        heading: "11. Governing Law",
        paragraphs: [
            "These Terms & Conditions are governed by and construed in accordance with the laws of Bangladesh, without regard to its conflict-of-law principles. Any disputes arising from these terms or your use of PixelMart will be resolved in the courts of Dhaka, Bangladesh.",
            "If any provision of these terms is found to be unenforceable, the remaining provisions will continue in full force. Our failure to enforce a right does not waive that right.",
        ],
    },
    {
        id: "changes-contact",
        heading: "12. Changes & Contact",
        paragraphs: [
            "We may revise these terms from time to time. Material changes will be posted on this page with an updated date, and continued use of PixelMart after changes take effect constitutes acceptance of the revised terms.",
            "Questions about these Terms & Conditions? Email support@pixelmart.com or use our contact form — we're glad to clarify anything.",
        ],
    },
];
