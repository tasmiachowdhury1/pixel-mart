
"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { ArrowUp, Download, Sparkles } from "lucide-react";

const marketplaceLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Products", href: "/products" },
    { name: "Explore Creators", href: "/creators" },
];

const accountLinks = [
    { name: "Become a Seller", href: "/become-a-seller" },
    { name: "Login", href: "/login" },
    { name: "Register", href: "/register" },
];

const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/", icon: faFacebookF },
    { name: "Instagram", href: "https://www.instagram.com/", icon: faInstagram },
    { name: "GitHub", href: "https://github.com/", icon: faGithub },
];

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative overflow-hidden border-t border-[#E8CFF0] bg-[#FDF5F3]">

            {/* Decorative glows */}
            <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#E8CFF0]/60 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D9A94A]/15 blur-3xl" />

            {/* Pixel motif */}
            <div className="pointer-events-none absolute right-8 top-16 hidden grid-cols-3 gap-1.5 xl:grid">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#E8CFF0]" />
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#D9A94A]" />
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#BE3984]/50" />
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#8F51EA]/40" />
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#E8CFF0]" />
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#D9A94A]/50" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-16">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <Link
                            href="/"
                            className="group inline-block transition-transform duration-300 hover:scale-105"
                        >
                            <Image
                                src="/image/logo.png"
                                alt="PixelMart Logo"
                                width={170}
                                height={113}
                                className="h-auto w-[170px]"
                            />
                        </Link>

                        <p className="mt-3 max-w-sm text-sm leading-7 text-[#77718B]">
                            Your creative marketplace for discovering,
                            buying, and sharing amazing digital products.
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 shadow-sm">
                            <Download size={14} className="text-[#D9A94A]" />
                            <span className="text-xs font-semibold tracking-wide text-[#59349A]">
                                Discover · Purchase · Download
                            </span>
                        </div>
                    </div>

                    {/* Marketplace */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Marketplace
                            <span className="h-1 w-8 rounded-full bg-[#D9A94A]" />
                        </h3>

                        <ul className="space-y-3.5">
                            {marketplaceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2.5 text-sm text-[#77718B] transition-colors duration-300 hover:text-[#401047]"
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8CFF0] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#D9A94A]" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Get Started */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Get Started
                            <span className="h-1 w-8 rounded-full bg-[#D9A94A]" />
                        </h3>

                        <ul className="space-y-3.5">
                            {accountLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2.5 text-sm text-[#77718B] transition-colors duration-300 hover:text-[#401047]"
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#E8CFF0] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#D9A94A]" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Connect With Us
                            <span className="h-1 w-8 rounded-full bg-[#D9A94A]" />
                        </h3>

                        <p className="max-w-sm text-sm leading-7 text-[#77718B]">
                            Follow PixelMart and stay connected with our
                            creative community.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8CFF0] bg-white text-[#59349A] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:bg-[#8F51EA] hover:text-white"
                                >
                                    <FontAwesomeIcon
                                        icon={social.icon}
                                        style={{
                                            width: "19px",
                                            height: "19px",
                                        }}
                                    />
                                </a>
                            ))}
                        </div>

                        <div className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                            <Sparkles size={15} className="text-[#BE3984]" />
                            <span className="text-xs font-semibold text-[#401047]">
                                Something new drops every week
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-14 flex flex-col items-center gap-5 border-t border-[#E8CFF0] pt-7 text-center sm:flex-row sm:justify-between sm:text-left">

                    <p className="text-xs text-[#77718B]">
                        © {new Date().getFullYear()} PixelMart. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs font-medium text-[#77718B]">
                        <Sparkles size={13} className="text-[#D9A94A]" />
                        Made for creators, with creativity.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="group flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#401047] hover:bg-[#401047] hover:text-white"
                    >
                        Back to top
                        <ArrowUp
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5"
                        />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
