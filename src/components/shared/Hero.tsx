
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Sparkles,
    Star,
    Palette,
    Code2,
    Layers3,
    Download,
    ShoppingBag,
} from "lucide-react";
import SearchBar from "@/components/shared/SearchBar";

const categories = [
    {
        icon: Code2,
        name: "Website Templates",
        category: "Website Templates",
        color: "bg-[#F1E5FA]",
        iconColor: "text-[#7543A0]",
    },
    {
        icon: Palette,
        name: "Graphics & Illustrations",
        category: "Graphics & Illustrations",
        color: "bg-[#FBEBD9]",
        iconColor: "text-[#C58A32]",
    },
    {
        icon: Layers3,
        name: "UI Kits & Components",
        category: "UI Kits",
        color: "bg-[#F8E5EF]",
        iconColor: "text-[#BE3984]",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: "easeOut" as const },
    },
};

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-[#FDF5F3]">

            {/* Background Decorations */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 30, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-40 top-10 -z-10 h-[400px] w-[400px] rounded-full bg-[#E8CFF0]/50 blur-[100px]"
            />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    y: [0, -30, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#D9A94A]/10 blur-[110px]"
            />

            <div className="mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">

                {/* Left Content */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.18,
                            },
                        },
                    }}
                    className="relative z-10"
                >

                    {/* Badge */}
                    <motion.div
                        variants={fadeUp}
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white/80 px-4 py-2 shadow-sm"
                    >
                        <motion.div
                            animate={{ rotate: [0, 20, -20, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <Sparkles size={15} className="text-[#D9A94A]" />
                        </motion.div>

                        <span className="text-xs font-semibold tracking-wide text-[#59349A]">
                            YOUR CREATIVE DIGITAL MARKETPLACE
                        </span>

                        <ArrowRight size={14} className="text-[#59349A]" />
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        variants={fadeUp}
                        className="max-w-[650px] text-4xl font-extrabold leading-[1.15] tracking-tight text-[#171018] sm:text-5xl lg:text-[62px]"
                    >
                        Discover Digital
                        <br />

                        <span className="relative inline-block text-[#401047]">
                            Products That
                        </span>

                        <br />

                        Inspire
                        <span className="text-[#D9A94A]">.</span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        variants={fadeUp}
                        className="mt-7 max-w-[520px] text-base leading-8 text-[#77718B] sm:text-lg"
                    >
                        Explore a world of creative possibilities. Discover
                        premium website templates, stunning graphics, UI kits
                        and digital resources — all in one marketplace.
                    </motion.p>

                    {/* Search */}
                    <motion.div variants={fadeUp}>
                        <SearchBar
                            className="mt-8 max-w-[520px]"
                            chips={["UI kits", "Templates", "Fonts", "Illustrations"]}
                            chipLabel="Popular:"
                            placeholder="Search products, creators, software..."
                        />
                    </motion.div>

                    {/* Buttons */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-9 flex flex-wrap items-center gap-4"
                    >
                        <Link
                            href="/products"
                            className="group inline-flex items-center gap-3 rounded-full bg-[#401047] px-7 py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(64,16,71,0.20)] transition duration-300 hover:-translate-y-1 hover:bg-[#59349A] hover:shadow-xl"
                        >
                            Explore Products

                            <motion.div
                                whileHover={{ x: 7 }}
                                transition={{ duration: 0.25 }}
                            >
                                <ArrowRight size={18} />
                            </motion.div>
                        </Link>

                        <Link
                            href="/become-a-seller"
                            className="inline-flex items-center gap-2 rounded-full border border-[#401047]/20 bg-white/70 px-7 py-4 text-sm font-bold text-[#401047] transition duration-300 hover:border-[#401047] hover:bg-[#E8CFF0]/50"
                        >
                            Become a Seller
                        </Link>
                    </motion.div>

                    {/* Trust Information */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[#E8CFF0] pt-7"
                    >
                        <div>
                            <p className="text-2xl font-extrabold text-[#401047]">
                                100%
                            </p>
                            <p className="mt-1 text-xs text-[#77718B]">
                                Digital Convenience
                            </p>
                        </div>

                        <div className="h-10 w-px bg-[#E8CFF0]" />

                        <div>
                            <div className="flex items-center gap-1">
                                <Star size={16} fill="#D9A94A" className="text-[#D9A94A]" />
                                <p className="text-2xl font-extrabold text-[#401047]">
                                    Creative
                                </p>
                            </div>
                            <p className="mt-1 text-xs text-[#77718B]">
                                Made for Creators
                            </p>
                        </div>

                        <div className="h-10 w-px bg-[#E8CFF0]" />

                        <div>
                            <p className="text-2xl font-extrabold text-[#401047]">
                                One Place
                            </p>
                            <p className="mt-1 text-xs text-[#77718B]">
                                Endless Possibilities
                            </p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right Visual */}
                <motion.div
                    initial={{ opacity: 0, x: 100, scale: 0.85 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{
                        duration: 1.1,
                        delay: 0.3,
                        ease: "easeOut",
                    }}
                    className="relative mx-auto w-full max-w-[560px]"
                >

                    {/* Main Background */}
                    <motion.div
                        animate={{
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute inset-5 rounded-[45px] bg-[#E8CFF0]/60 blur-2xl"
                    />

                    <motion.div
                        whileHover={{ y: -8 }}
                        transition={{ duration: 0.4 }}
                        className="relative overflow-hidden rounded-[32px] border border-white bg-white/80 p-4 shadow-[0_25px_80px_rgba(64,16,71,0.13)] sm:p-6"
                    >

                        {/* Top Bar */}
                        <div className="flex items-center justify-between border-b border-[#F0E7F2] pb-5">
                            <div>
                                <p className="text-xs font-semibold text-[#A18BA5]">
                                    PIXELMART COLLECTION
                                </p>
                                <h3 className="mt-1 text-xl font-extrabold text-[#401047]">
                                    Explore Creativity
                                </h3>
                            </div>

                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6EFF8] text-[#401047]"
                            >
                                <ShoppingBag size={19} />
                            </motion.div>
                        </div>

                        {/* Featured Product */}
                        <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#401047] p-5 sm:p-7">

                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 35,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[30px] border-white/10"
                            />

                            <div className="relative z-10">
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9A94A] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#401047]">
                                    <Sparkles size={12} />
                                    Featured Collection
                                </span>

                                <h3 className="mt-5 max-w-[280px] text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                                    Create Something
                                    <span className="text-[#E8CFF0]"> Amazing.</span>
                                </h3>

                                <p className="mt-3 max-w-[250px] text-xs leading-6 text-white/70">
                                    Everything you need to bring your next big idea to life.
                                </p>
                            </div>

                            {/* Decorative Tiles */}
                            <div className="relative mt-6 grid grid-cols-3 gap-3">
                                {[Code2, Palette, Layers3].map((Icon, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 35, rotate: -15 }}
                                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                                        transition={{
                                            duration: 0.7,
                                            delay: 0.8 + index * 0.2,
                                        }}
                                        whileHover={{
                                            scale: 1.12,
                                            rotate: 8,
                                        }}
                                        className={`flex aspect-square items-center justify-center rounded-2xl ${index === 0
                                                ? "bg-[#E8CFF0]"
                                                : index === 1
                                                    ? "bg-[#D9A94A]"
                                                    : "bg-[#FDF5F3]"
                                            }`}
                                    >
                                        <Icon size={35} className="text-[#401047]" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Category Cards */}
                        <div className="mt-5">
                            <div className="mb-3 flex items-center justify-between">
                                <h4 className="text-sm font-bold text-[#401047]">
                                    Popular Categories
                                </h4>

                                <Link
                                    href="/products"
                                    className="text-xs font-semibold text-[#8F51EA] hover:underline"
                                >
                                    View All
                                </Link>
                            </div>

                            <div className="space-y-2">
                                {categories.map((category, index) => {
                                    const Icon = category.icon;

                                    return (
                                        <motion.div
                                            key={category.name}
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.6,
                                                delay: 1 + index * 0.2,
                                            }}
                                            whileHover={{ x: 8 }}
                                        >
                                            <Link
                                                href={`/products?category=${encodeURIComponent(category.category)}`}
                                                className="group flex items-center gap-3 rounded-xl border border-[#F0E7F2] bg-white p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#E8CFF0] hover:shadow-md"
                                            >
                                                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${category.color}`}>
                                                    <Icon
                                                        size={20}
                                                        className={category.iconColor}
                                                    />
                                                </div>

                                                <span className="flex-1 text-xs font-bold text-[#401047]">
                                                    {category.name}
                                                </span>

                                                <ArrowRight
                                                    size={16}
                                                    className="text-[#A18BA5] transition group-hover:translate-x-1 group-hover:text-[#401047]"
                                                />
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Bottom Label */}
                        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] font-medium text-[#8B6B91]">
                            <Download size={14} className="text-[#D9A94A]" />
                            Discover. Purchase. Download.
                        </div>
                    </motion.div>

                    {/* Floating Decorative Element */}
                    <motion.div
                        animate={{
                            y: [0, -12, 0],
                            rotate: [0, 2, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-3 top-20 hidden rounded-2xl border border-[#E8CFF0] bg-white p-4 shadow-xl sm:block lg:-right-8"
                    >
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBEBD9]">
                                <Sparkles size={19} className="text-[#C58A32]" />
                            </div>

                            <div>
                                <p className="text-xs font-bold text-[#401047]">
                                    Made for Creators
                                </p>
                                <p className="text-[10px] text-[#A18BA5]">
                                    Unlimited Inspiration
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
