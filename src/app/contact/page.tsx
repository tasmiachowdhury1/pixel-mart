import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
    title: "Contact PixelMart | Get in Touch",
    description:
        "Have a question about PixelMart? Reach out to our team — support, partnerships, and seller enquiries. We usually reply within one business day.",
};

export default function ContactPage() {
    return <ContactContent />;
}
