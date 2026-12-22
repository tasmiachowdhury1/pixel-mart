import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
    title: "About PixelMart | Our Mission & Story",
    description:
        "Learn about PixelMart — the digital product marketplace connecting creators and buyers, our mission, how the marketplace works, and the team behind it.",
};

export default function AboutPage() {
    return <AboutContent />;
}
