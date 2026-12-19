
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Store } from "lucide-react";

const CallToAction = () => {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage: "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                    WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, black, transparent)",
                    maskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Decorative rings */}
            <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full border border-[#E8CFF0]"
                aria-hidden="true"
            />

            <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -right-20 bottom-6 h-40 w-40 rounded-full border border-[#E8CFF0]"
                aria-hidden="true"
            />

            <motion.span
                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-16 top-14 h-2.5 w-2.5 rounded-full bg-[#D9A94A]/70"
                aria-hidden="true"
            />

            <motion.span
                animate={{ y: [0, 10, 0], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-20 bottom-20 h-2 w-2 rounded-full bg-[#8F51EA]/50"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        <Sparkles size={14} />
                        Start Your Journey
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Ready to Explore{" "}
                        <span className="text-[#D9A94A]">
                            PixelMart?
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Discover amazing digital products or share your
                        creativity with a community of talented creators.
                    </p>
                </motion.div>

                {/* CTA Card */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    whileHover={{ y: -8 }}
                    className="group relative isolate mx-auto max-w-4xl transition-all duration-300"
                >

                    {/* Spotlight glow - compact, stays behind the card */}
                    <motion.div
                        animate={{
                            scale: [1, 1.08, 1],
                            opacity: [0.55, 0.85, 0.55],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -z-10 left-1/2 top-1/2 h-[340px] w-[min(760px,100%)] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8CFF0]/55 blur-3xl"
                    />

                    <motion.div
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.4, 0.7, 0.4],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -z-10 left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9A94A]/15 blur-3xl"
                    />

                    <div className="pointer-events-none absolute -z-10 -left-10 top-1/3 h-40 w-40 -translate-y-1/2 rounded-full bg-[#8F51EA]/12 blur-3xl" />

                    {/* Gold corner accents */}
                    <span className="pointer-events-none absolute -left-3 -top-3 z-20 h-7 w-7 border-l-2 border-t-2 border-[#D9A94A]" />

                    <span className="pointer-events-none absolute -right-3 -top-3 z-20 h-7 w-7 border-r-2 border-t-2 border-[#D9A94A]" />

                    <span className="pointer-events-none absolute -bottom-3 -left-3 z-20 h-7 w-7 border-b-2 border-l-2 border-[#D9A94A]" />

                    <span className="pointer-events-none absolute -bottom-3 -right-3 z-20 h-7 w-7 border-b-2 border-r-2 border-[#D9A94A]" />

                    {/* White CTA Card */}
                    <div className="relative z-10 rounded-2xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 text-center shadow-[0_20px_50px_-30px_rgba(64,16,71,0.35)] transition-all duration-300 hover:border-[#8F51EA] hover:shadow-[0_28px_60px_-28px_rgba(64,16,71,0.4)] md:p-12">

                        <motion.div
                            animate={{
                                y: [0, -5, 0],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8CFF0] to-[#F6E7F7] text-[#59349A] ring-1 ring-inset ring-white/80 transition-all duration-300 group-hover:from-[#401047] group-hover:to-[#59349A] group-hover:text-white"
                        >
                            <Sparkles size={27} strokeWidth={1.8} />
                        </motion.div>

                        <h3 className="text-xl font-bold text-[#401047] md:text-2xl">
                            Turn Your Ideas Into{" "}
                            <span className="text-[#D9A94A]">
                                Something Amazing
                            </span>
                        </h3>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#77718B]">
                            Find the perfect resources for your next project
                            or become a seller and let the world discover your work.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#401047]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-xl hover:shadow-[#401047]/25"
                            >
                                Explore Products

                                <motion.span
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ArrowRight size={18} />
                                </motion.span>
                            </Link>

                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8F51EA] hover:bg-[#FDF5F3] hover:shadow-md"
                            >
                                <Store size={18} />
                                Become a Seller
                            </Link>
                        </div>

                        {/* Bottom Accent */}
                        <motion.div
                            initial={{ width: 48 }}
                            whileInView={{ width: 96 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
