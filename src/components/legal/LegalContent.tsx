"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ScrollText, Sparkles } from "lucide-react";
import type { LegalSection } from "./types";

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" as const },
    },
};

interface LegalContentProps {
    eyebrow: string;
    title: React.ReactNode;
    intro: string;
    lastUpdated: string;
    sections: LegalSection[];
    related?: { href: string; label: string };
}

const LegalContent = ({
    eyebrow,
    title,
    intro,
    lastUpdated,
    sections,
    related,
}: LegalContentProps) => {
    const scrollToSection = (
        e: React.MouseEvent<HTMLAnchorElement>,
        id: string
    ) => {
        e.preventDefault();

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <main className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">
            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Ambient blobs */}
            <motion.div
                animate={{ scale: [1, 1.15, 1], x: [0, 25, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-24 top-0 -z-10 h-[250px] w-[250px] rounded-full bg-[#E8CFF0]/60 blur-[65px]"
                aria-hidden="true"
            />

            <motion.div
                animate={{ scale: [1, 1.2, 1], y: [0, -25, 0] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[280px] w-[280px] rounded-full bg-[#D9A94A]/12 blur-[70px]"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-6xl">
                {/* Hero */}
                <div className="text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
                    >
                        <Sparkles size={14} className="text-[#D9A94A]" />
                        {eyebrow}
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-[#401047] sm:text-5xl"
                    >
                        {title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77718B] sm:text-base"
                    >
                        {intro}
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold text-[#59349A] shadow-sm"
                    >
                        <ScrollText size={14} className="text-[#D9A94A]" />
                        {lastUpdated}
                    </motion.p>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-4 lg:gap-8">
                    {/* Table of contents */}
                    <motion.aside
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:sticky lg:top-28 lg:self-start"
                    >
                        <div className="rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm">
                            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#401047]">
                                <BookOpen size={15} className="text-[#59349A]" />
                                On This Page
                            </h2>

                            <nav className="mt-4 space-y-1.5">
                                {sections.map((section) => (
                                    <a
                                        key={section.id}
                                        href={`#${section.id}`}
                                        onClick={(e) =>
                                            scrollToSection(e, section.id)
                                        }
                                        className="group flex items-start gap-2 rounded-lg px-2 py-1.5 text-xs leading-5 text-[#77718B] transition-colors duration-300 hover:bg-[#FDF5F3] hover:text-[#401047]"
                                    >
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8CFF0] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#D9A94A]" />
                                        {section.heading}
                                    </a>
                                ))}
                            </nav>
                        </div>

                        {related && (
                            <Link
                                href={related.href}
                                className="group mt-5 flex items-center justify-between gap-2 rounded-2xl border border-[#E8CFF0] bg-[#401047] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#59349A]"
                            >
                                {related.label}
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        )}
                    </motion.aside>

                    {/* Sections */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-5 lg:col-span-3"
                    >
                        {sections.map((section) => (
                            <motion.section
                                key={section.id}
                                id={section.id}
                                variants={itemVariants}
                                className="scroll-mt-28 rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-8"
                            >
                                <h2 className="text-lg font-extrabold text-[#401047] sm:text-xl">
                                    {section.heading}
                                </h2>

                                <div className="mt-4 space-y-3">
                                    {section.paragraphs.map((paragraph, i) => (
                                        <p
                                            key={i}
                                            className="text-sm leading-7 text-[#77718B]"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>

                                {section.bullets && (
                                    <ul className="mt-4 space-y-2.5">
                                        {section.bullets.map((bullet, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-3 rounded-xl bg-[#FDF5F3] px-4 py-3 text-sm leading-6 text-[#77718B]"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A94A]" />
                                                {bullet}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </motion.section>
                        ))}

                        {/* Footer note */}
                        <motion.div
                            variants={itemVariants}
                            className="rounded-3xl border border-[#E8CFF0] bg-gradient-to-r from-[#59349A] to-[#401047] p-6 text-center sm:p-8"
                        >
                            <p className="text-sm font-bold text-white">
                                Still have questions?
                            </p>
                            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-[#E8CFF0]">
                                Our team is happy to clarify anything about
                                this document — just send us a message.
                            </p>

                            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#401047] transition hover:-translate-y-0.5 hover:shadow-lg"
                                >
                                    Contact Us
                                    <ArrowRight size={15} />
                                </Link>

                                <Link
                                    href="/"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                                >
                                    Back to Home
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default LegalContent;
