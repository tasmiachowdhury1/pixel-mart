
"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faGithub,
    faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { ArrowUp, Download, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const marketplaceLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Products", href: "/products" },
    { name: "Explore Creators", href: "/creators" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

const accountLinks = [
    { name: "Become a Seller", href: "/become-a-seller" },
    { name: "Login", href: "/login" },
    { name: "Register", href: "/register" },
];

const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms" },
];

const socialLinks = [
    { name: "X (Twitter)", href: "https://x.com/", icon: faXTwitter },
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
            <motion.div
                animate={{ scale: [1, 1.15, 1], x: [0, 20, 0] }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#E8CFF0]/60 blur-3xl"
            />
            <motion.div
                animate={{ scale: [1, 1.2, 1], y: [0, -18, 0] }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D9A94A]/15 blur-3xl"
            />

            {/* Pixel motif */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: { staggerChildren: 0.12 },
                    },
                }}
                className="pointer-events-none absolute right-8 top-16 hidden grid-cols-3 gap-1.5 xl:grid"
            >
                {[
                    "bg-[#E8CFF0]",
                    "bg-[#D9A94A]",
                    "bg-[#BE3984]/50",
                    "bg-[#8F51EA]/40",
                    "bg-[#E8CFF0]",
                    "bg-[#D9A94A]/50",
                ].map((color, index) => (
                    <motion.span
                        key={index}
                        variants={{
                            hidden: { opacity: 0, scale: 0.4 },
                            visible: {
                                opacity: 1,
                                scale: 1,
                                transition: { duration: 0.4 },
                            },
                        }}
                        className={`h-2.5 w-2.5 rounded-[3px] ${color}`}
                    >
                        <motion.span
                            className="block h-full w-full rounded-[3px]"
                            animate={{ opacity: [1, 0.4, 1] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: index * 0.3,
                                ease: "easeInOut",
                            }}
                        />
                    </motion.span>
                ))}
            </motion.div>

            <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-16">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-3">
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

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            whileHover={{ y: -4 }}
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 shadow-sm"
                        >
                            <motion.span
                                animate={{ rotate: [0, -12, 12, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex"
                            >
                                <Download size={14} className="text-[#D9A94A]" />
                            </motion.span>
                            <span className="text-xs font-semibold tracking-wide text-[#59349A]">
                                Discover · Purchase · Download
                            </span>
                        </motion.div>
                    </div>

                    {/* Marketplace */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Marketplace
                            <motion.span
    initial={{ width: 0 }}
    whileInView={{ width: 32 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="h-1 rounded-full bg-[#D9A94A]"
/>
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
                            <motion.span
    initial={{ width: 0 }}
    whileInView={{ width: 32 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="h-1 rounded-full bg-[#D9A94A]"
/>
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

                    {/* Legal */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Legal
                            <motion.span
    initial={{ width: 0 }}
    whileInView={{ width: 32 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="h-1 rounded-full bg-[#D9A94A]"
/>
                        </h3>

                        <ul className="space-y-3.5">
                            {legalLinks.map((link) => (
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
                    <div className="sm:col-span-2 lg:col-span-3">
                        <h3 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                            Connect With Us
                            <motion.span
    initial={{ width: 0 }}
    whileInView={{ width: 32 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="h-1 rounded-full bg-[#D9A94A]"
/>
                        </h3>

                        <p className="max-w-sm text-sm leading-7 text-[#77718B]">
                            Follow PixelMart and stay connected with our
                            creative community.
                        </p>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: { staggerChildren: 0.12 },
                                },
                            }}
                            className="mt-6 flex items-center gap-3"
                        >
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    variants={{
                                        hidden: { opacity: 0, y: 20, scale: 0.6 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                            transition: { duration: 0.5 },
                                        },
                                    }}
                                    whileHover={{
                                        y: -6,
                                        scale: 1.12,
                                        rotate: 8,
                                    }}
                                    whileTap={{ scale: 0.92 }}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8CFF0] bg-white text-[#59349A] shadow-sm transition-colors duration-300 hover:border-[#8F51EA] hover:bg-[#8F51EA] hover:text-white"
                                >
                                    <FontAwesomeIcon
                                        icon={social.icon}
                                        style={{
                                            width: "19px",
                                            height: "19px",
                                        }}
                                    />
                                </motion.a>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            whileHover={{ y: -4, scale: 1.02 }}
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm"
                        >
                            <motion.span
                                animate={{
                                    rotate: [0, 20, -20, 0],
                                    scale: [1, 1.15, 1],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex"
                            >
                                <Sparkles size={15} className="text-[#BE3984]" />
                            </motion.span>
                            <span className="text-xs font-semibold text-[#401047]">
                                Something new drops every week
                            </span>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-14 flex flex-col items-center gap-5 border-t border-[#E8CFF0] pt-7 text-center sm:flex-row sm:justify-between sm:text-left">

                    <p className="text-xs text-[#77718B]">
                        © {new Date().getFullYear()} PixelMart. All rights reserved.
                    </p>

                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="flex items-center gap-2 text-xs font-medium text-[#77718B]"
                    >
                        <motion.span
                            animate={{ rotate: [0, 20, -20, 0] }}
                            transition={{
                                duration: 3.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="flex"
                        >
                            <Sparkles size={13} className="text-[#D9A94A]" />
                        </motion.span>
                        Made for creators, with creativity.
                    </motion.p>

                    <motion.button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm transition-colors duration-300 hover:border-[#401047] hover:bg-[#401047] hover:text-white"
                    >
                        Back to top
                        <motion.span
                            animate={{ y: [0, -3, 0] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="flex"
                        >
                            <ArrowUp size={15} />
                        </motion.span>
                    </motion.button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
