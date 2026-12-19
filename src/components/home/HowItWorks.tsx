
"use client";

import {
    Search,
    ShoppingCart,
    CreditCard,
    Download,
    ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Explore Products",
        description:
            "Browse our collection of digital products and discover resources that match your needs.",
        icon: Search,
    },
    {
        number: "02",
        title: "Choose Your Product",
        description:
            "Explore product details, compare options, and select the perfect digital product.",
        icon: ShoppingCart,
    },
    {
        number: "03",
        title: "Complete Your Purchase",
        description:
            "Enjoy a smooth and secure checkout experience with our simple payment process.",
        icon: CreditCard,
    },
    {
        number: "04",
        title: "Download Instantly",
        description:
            "Get instant access to your purchased digital products and start creating.",
        icon: Download,
    },
];

const HowItWorks = () => {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] py-20 md:py-24">

            {/* Decoration: diagonal stripes + step trail */}
            <motion.div
                animate={{ rotate: [12, 18, 12], x: [0, -10, 0] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rotate-12 bg-[repeating-linear-gradient(45deg,#8F51EA_0px,#8F51EA_2px,transparent_2px,transparent_16px)] opacity-15"
            />

            <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-[#D9A94A]/30 lg:block" />

            <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-24 bottom-16 h-48 w-48 rounded-full border border-[#E8CFF0]"
            />

            <div className="relative mx-auto max-w-7xl px-5 md:px-8">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        Simple Process
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        How <span className="text-[#D9A94A]">PixelMart</span> Works
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Getting your favorite digital products is easier than
                        ever. Follow these four simple steps and start creating.
                    </p>
                </motion.div>

                {/* Steps */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.18,
                            },
                        },
                    }}
                    className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.number}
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
                                className="group relative rounded-2xl border border-purple-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-purple-300 hover:shadow-xl"
                            >
                                {/* Number */}
                                <div className="mb-6 flex items-center justify-between">
                                    <motion.span
                                        whileHover={{ scale: 1.1 }}
                                        className="text-4xl font-extrabold text-purple-100 transition-colors group-hover:text-purple-200"
                                    >
                                        {step.number}
                                    </motion.span>

                                    <motion.div
                                        whileHover={{
                                            rotate: 8,
                                            scale: 1.08,
                                        }}
                                        transition={{ duration: 0.25 }}
                                        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white"
                                    >
                                        <Icon size={27} />
                                    </motion.div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {step.description}
                                </p>

                                {/* Bottom Accent */}
                                <motion.div
                                    initial={{ width: 48 }}
                                    whileInView={{ width: 48 }}
                                    whileHover={{ width: 80 }}
                                    transition={{ duration: 0.3 }}
                                    className="mt-6 h-1 rounded-full bg-purple-400 transition-colors group-hover:bg-purple-600"
                                />

                                {/* Arrow */}
                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-purple-300 lg:block">
                                        <motion.div
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <ArrowRight size={25} />
                                        </motion.div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <p className="text-sm font-medium text-gray-600">
                        Your next creative project starts with{" "}
                        <span className="font-bold text-purple-600">
                            PixelMart.
                        </span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
