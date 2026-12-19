"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    LayoutTemplate,
    Palette,
    Image,
    Code2,
    BookOpen,
    Layers3,
    ArrowUpRight,
} from "lucide-react";

const categories = [
    {
        id: "1",
        name: "Website Templates",
        description: "Ready-to-use website designs and templates.",
        icon: LayoutTemplate,
        count: "Templates",
    },
    {
        id: "2",
        name: "UI Kits",
        description: "Beautiful UI kits and interface components.",
        icon: Palette,
        count: "Design Resources",
    },
    {
        id: "3",
        name: "Graphics & Illustrations",
        description: "Creative graphics, illustrations, and visuals.",
        icon: Image,
        count: "Creative Assets",
    },
    {
        id: "4",
        name: "Source Code",
        description: "Useful source-code packages and projects.",
        icon: Code2,
        count: "Code Resources",
    },
    {
        id: "5",
        name: "E-books",
        description: "Digital books, guides, and learning materials.",
        icon: BookOpen,
        count: "Digital Books",
    },
    {
        id: "6",
        name: "Presentation Templates",
        description: "Professional slides and presentation designs.",
        icon: Layers3,
        count: "Presentation Assets",
    },
];

const headingVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: "easeOut" as const },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 80,
        scale: 0.85,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut" as const,
        },
    },
};

export default function Categories() {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-4 py-20 sm:px-6 lg:px-8">

            {/* Decorative backgrounds */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-2 border-dashed border-[#8F51EA]/25"
            />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 90, 180],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-28 top-44 h-16 w-16 rounded-full border border-[#D9A94A]/50"
            />

            <motion.div
                animate={{
                    x: [0, 30, 0],
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-24 bottom-16 h-48 w-48 rounded-full border border-[#E8CFF0]"
            />

            <div className="relative mx-auto max-w-[1400px]">

                {/* Section heading */}
                <motion.div
                    variants={headingVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]"
                    >
                        Explore Categories
                    </motion.span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Find the Perfect
                        <span className="text-[#D9A94A]"> Digital Assets</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Explore a collection of digital resources created to
                        help you design, develop, and create something amazing.
                    </p>
                </motion.div>

                {/* Category cards */}
                <motion.div
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.18,
                                delayChildren: 0.2,
                            },
                        },
                    }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <motion.div
                                key={category.id}
                                variants={cardVariants}
                                whileHover={{
                                    y: -14,
                                    scale: 1.04,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Link
                                    href={{
                                        pathname: "/products",
                                        query: {
                                            category: category.name,
                                        },
                                    }}
                                    className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 shadow-[0_5px_25px_rgba(64,16,71,0.04)] transition-all duration-300 hover:border-[#8F51EA]/50 hover:shadow-[0_15px_35px_rgba(64,16,71,0.12)]"
                                >
                                    {/* Decorative corner */}
                                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#E8CFF0]/40 transition-transform duration-300 group-hover:scale-150" />

                                    <div className="relative flex items-start justify-between">
                                        <motion.div
                                            whileHover={{
                                                rotate: 12,
                                                scale: 1.2,
                                            }}
                                            transition={{ duration: 0.3 }}
                                            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8CFF0]/60 text-[#59349A] transition-all duration-300 group-hover:bg-[#401047] group-hover:text-white"
                                        >
                                            <Icon size={27} strokeWidth={1.8} />
                                        </motion.div>

                                        <motion.div
                                            whileHover={{
                                                x: 6,
                                                y: -6,
                                                rotate: 15,
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <ArrowUpRight
                                                size={22}
                                                className="text-[#A18BA5] transition-colors duration-300 group-hover:text-[#8F51EA]"
                                            />
                                        </motion.div>
                                    </div>

                                    <div className="relative mt-7">
                                        <h3 className="text-xl font-bold text-[#401047]">
                                            {category.name}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                            {category.description}
                                        </p>
                                    </div>

                                    <div className="relative mt-auto pt-6">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                            {category.count}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D9A94A] transition-all duration-300 group-hover:w-full" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Explore all */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A] hover:shadow-lg"
                    >
                        Explore All Products
                        <ArrowUpRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}