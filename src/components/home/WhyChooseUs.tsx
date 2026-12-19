
"use client";

import {
    ShieldCheck,
    Download,
    Wallet,
    BadgeCheck,
    ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        number: "01",
        icon: ShieldCheck,
        title: "Secure Purchases",
        description:
            "Shop with confidence through secure payment processing and a reliable purchasing experience.",
    },
    {
        number: "02",
        icon: Download,
        title: "Instant Downloads",
        description:
            "Get immediate access to your purchased digital products without waiting for delivery.",
    },
    {
        number: "03",
        icon: Wallet,
        title: "Creator-Friendly",
        description:
            "Give independent creators the tools they need to publish products, manage sales, and grow.",
    },
    {
        number: "04",
        icon: BadgeCheck,
        title: "Transparent Information",
        description:
            "Explore clear product descriptions, previews, ratings, and pricing before making a purchase.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Decoration: rotated diamonds */}
            <motion.div
                animate={{ rotate: [45, 55, 45], y: [0, -12, 0] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 top-28 h-44 w-44 rotate-45 rounded-3xl border-2 border-[#8F51EA]/25"
            />

            <motion.div
                animate={{ rotate: [45, 35, 45], scale: [1, 1.08, 1] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-44 top-80 h-20 w-20 rotate-45 rounded-2xl border border-[#D9A94A]/50"
            />

            <motion.div
                animate={{ rotate: [45, 55, 45], y: [0, 10, 0] }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-20 bottom-28 h-36 w-36 rotate-45 rounded-3xl border border-[#E8CFF0]"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        The PixelMart Difference
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Why Choose{" "}
                        <span className="text-[#D9A94A]">
                            PixelMart?
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Everything you need to discover creative digital
                        resources or turn your creativity into income.
                    </p>
                </motion.div>

                {/* Feature Cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.number}
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 35,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.6,
                                            ease: "easeOut",
                                        },
                                    },
                                }}
                                whileHover={{
                                    y: -8,
                                    transition: { duration: 0.25 },
                                }}
                                className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl"
                            >
                                {/* Number */}
                                <motion.span
                                    whileHover={{ scale: 1.12 }}
                                    className="absolute right-6 top-5 text-4xl font-black text-[#E8CFF0] transition-colors duration-300 group-hover:text-[#DCC1E9]"
                                >
                                    {feature.number}
                                </motion.span>

                                {/* Icon */}
                                <motion.div
                                    whileHover={{
                                        rotate: 6,
                                        scale: 1.08,
                                    }}
                                    transition={{ duration: 0.25 }}
                                    className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A] transition-all duration-300 group-hover:bg-[#401047] group-hover:text-white"
                                >
                                    <Icon size={27} strokeWidth={1.8} />
                                </motion.div>

                                {/* Content */}
                                <h3 className="mb-3 text-lg font-bold text-[#401047]">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-7 text-[#77718B]">
                                    {feature.description}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-[#F0E5F2] pt-4">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                        PixelMart Benefits
                                    </span>

                                    <motion.div
                                        whileHover={{
                                            x: 4,
                                            y: -4,
                                        }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ArrowUpRight
                                            size={18}
                                            className="text-[#BE3984] transition-transform duration-300"
                                        />
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
