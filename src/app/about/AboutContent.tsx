
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    Compass,
    Download,
    WandSparkles,
    Package,
    Rocket,
    Search,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Star,
    Store,
    Users,
    Zap,
} from "lucide-react";

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" as const },
    },
};

const values = [
    {
        icon: WandSparkles,
        number: "01",
        title: "Creativity Without Limits",
        description:
            "Turn your imagination into something extraordinary. Discover creative resources that help bring your ideas to life.",
        iconBg: "bg-[#F3EAFB]",
        iconColor: "text-[#8F51EA]",
        accent: "bg-[#8F51EA]",
    },
    {
        icon: ShieldCheck,
        number: "02",
        title: "A Marketplace You Can Trust",
        description:
            "Shop confidently with reviewed product listings, secure Stripe payments, and a marketplace built around transparency.",
        iconBg: "bg-[#EAF5EF]",
        iconColor: "text-[#39845A]",
        accent: "bg-[#39845A]",
    },
    {
        icon: Users,
        number: "03",
        title: "Built Around Creators",
        description:
            "We give independent creators a place to showcase their work, connect with buyers, and grow their digital business.",
        iconBg: "bg-[#FBEBD9]",
        iconColor: "text-[#C58A32]",
        accent: "bg-[#C58A32]",
    },
    {
        icon: Zap,
        number: "04",
        title: "Everything in an Instant",
        description:
            "Skip the waiting. Once your payment is confirmed, your purchased digital products are ready to access.",
        iconBg: "bg-[#FCEBF2]",
        iconColor: "text-[#BE3984]",
        accent: "bg-[#BE3984]",
    },
];

const creatorSteps = [
    {
        number: "01",
        icon: Store,
        title: "Apply as a seller",
        description:
            "Tell us about your store and the digital products you plan to sell. Our team reviews every application.",
    },
    {
        number: "02",
        icon: Package,
        title: "Upload your products",
        description:
            "Add descriptions, previews, categories, and pricing. Admins approve listings to keep quality high.",
    },
    {
        number: "03",
        icon: Rocket,
        title: "Earn on every sale",
        description:
            "Track orders, earnings, and reviews from your seller dashboard — payouts follow each completed order.",
    },
];

const buyerSteps = [
    {
        number: "01",
        icon: Search,
        title: "Discover",
        description:
            "Browse categories or search for exactly what you need — UI kits, graphics, templates, and more.",
    },
    {
        number: "02",
        icon: ShoppingBag,
        title: "Checkout securely",
        description:
            "Pay safely through Stripe with your card. Your order is recorded instantly in your account.",
    },
    {
        number: "03",
        icon: Download,
        title: "Download instantly",
        description:
            "Access your purchased files any time from the buyer dashboard, on any device.",
    },
];

const stats = [
    { value: "10K+", label: "Digital products" },
    { value: "2.5K+", label: "Active creators" },
    { value: "120+", label: "Countries served" },
    { value: "4.9/5", label: "Average rating" },
];

const team = [
    {
        name: "Ayesha Rahman",
        role: "Co-founder & CEO",
        bio: "Product designer turned marketplace builder, obsessed with clean experiences.",
        initials: "AR",
        color: "from-[#59349A] to-[#401047]",
    },
    {
        name: "Tanvir Hasan",
        role: "Head of Engineering",
        bio: "Keeps PixelMart fast, secure, and boringly reliable behind the scenes.",
        initials: "TH",
        color: "from-[#8F51EA] to-[#59349A]",
    },
    {
        name: "Nusrat Jahan",
        role: "Community & Trust",
        bio: "Reviews seller applications and makes sure buyers always feel at home.",
        initials: "NJ",
        color: "from-[#BE3984] to-[#8F51EA]",
    },
];

const floatingShapeTransition = {
    duration: 9,
    repeat: Infinity,
    ease: "easeInOut" as const,
};

function SectionShell({ children }: { children: React.ReactNode }) {
    return (
        <section className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">

            {/* Floating geometric decorations */}
            <motion.div
                animate={{
                    y: [0, -30, 0],
                    rotate: [0, 90, 180],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute left-[7%] top-24 -z-10 h-16 w-16 rounded-2xl border border-[#8F51EA]/20"
                aria-hidden="true"
            />

            <motion.div
                animate={{
                    y: [0, 25, 0],
                    rotate: [0, -45, 0],
                    scale: [1, 1.15, 1],
                }}
                transition={floatingShapeTransition}
                className="pointer-events-none absolute right-[8%] top-36 -z-10 h-10 w-10 rotate-45 border border-[#D9A94A]/50"
                aria-hidden="true"
            />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, 25, 0],
                    y: [0, -15, 0],
                }}
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-24 top-0 -z-10 h-[250px] w-[250px] rounded-full bg-[#E8CFF0]/60 blur-[65px]"
                aria-hidden="true"
            />

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    y: [0, -25, 0],
                    x: [0, -15, 0],
                }}
                transition={{
                    duration: 13,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[280px] w-[280px] rounded-full bg-[#D9A94A]/15 blur-[70px]"
                aria-hidden="true"
            />

            {/* Rotating orbit */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -bottom-20 right-[15%] -z-10 h-48 w-48 rounded-full border border-dashed border-[#8F51EA]/20"
                aria-hidden="true"
            >
                <span className="absolute left-5 top-5 h-3 w-3 rounded-full bg-[#D9A94A]/70" />
            </motion.div>

            <div className="relative mx-auto max-w-6xl">{children}</div>
        </section>
    );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
    return (
        <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
        >
            <Sparkles size={14} className="text-[#D9A94A]" />
            {children}
        </motion.p>
    );
}

const AboutContent = () => {
    return (
        <main>
            {/* ---------------------------------- Hero --------------------------------- */}
            <SectionShell>
                <div className="relative z-10 text-center">

                    <Eyebrow>About PixelMart</Eyebrow>

                    <motion.h1
                        initial={{ opacity: 0, y: 45 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-[#401047] sm:text-5xl xl:text-6xl"
                    >
                        Where Digital Creativity{" "}
                        <span className="bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#BE3984] bg-clip-text text-transparent">
                            Meets Opportunity.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#77718B] sm:text-lg"
                    >
                        PixelMart is a marketplace where creators sell
                        digital products and buyers get instant access to
                        the resources they need — templates, graphics,
                        UI kits, and everything in between.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                        className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
                    >
                        <motion.div whileHover={{ y: -5 }} whileTap={{ scale: 0.97 }}>
                            <Link
                                href="/products"
                                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#59349A]/20 transition-all duration-300 hover:bg-[#59349A]"
                            >
                                <ShoppingBag size={17} />
                                Explore Products
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>

                        <motion.div whileHover={{ y: -5 }} whileTap={{ scale: 0.97 }}>
                            <Link
                                href="/become-a-seller"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-bold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:shadow-lg hover:shadow-[#59349A]/10"
                            >
                                <Store size={17} />
                                Become a Seller
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                {/* -------------------------------- Mission ------------------------------- */}
                <div className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-14">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={containerVariants}
                    >
                        <motion.div variants={itemVariants}>
                            <Eyebrow>Our Mission</Eyebrow>
                        </motion.div>

                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl font-extrabold leading-tight text-[#401047] sm:text-4xl"
                        >
                            Great ideas deserve a place to be sold.
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="mt-5 text-sm leading-7 text-[#77718B] sm:text-base"
                        >
                            PixelMart started with a simple observation:
                            brilliant creators were building amazing digital
                            resources, but the tools for selling them were
                            clunky, expensive, or built for physical goods.
                            We wanted a marketplace that understood digital
                            products from day one — instant delivery, clear
                            licensing, and payouts that make sense.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="mt-4 text-sm leading-7 text-[#77718B] sm:text-base"
                        >
                            Today, PixelMart is where independent creators
                            turn their craft into income, and where buyers
                            find vetted, high-quality assets without the
                            guesswork. Every listing is reviewed, every
                            payment is protected, and every download is
                            available the second it&apos;s purchased.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="mt-7 flex flex-wrap gap-3"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm text-[#77718B] shadow-sm">
                                <BadgeCheck size={17} className="text-[#59349A]" />
                                Reviewed listings
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm text-[#77718B] shadow-sm">
                                <ShieldCheck size={17} className="text-[#59349A]" />
                                Stripe-secured payments
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm text-[#77718B] shadow-sm">
                                <Download size={17} className="text-[#D9A94A]" />
                                Instant downloads
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Quote card */}
                    <motion.div
                        initial={{ opacity: 0, y: 45, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        whileHover={{ y: -8, rotate: 0.5 }}
                        className="relative rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-8 shadow-[0_30px_70px_-45px_rgba(64,16,71,0.45)] sm:p-10"
                    >
                        {/* Animated corner accents */}
                        <motion.span
                            animate={{ rotate: [0, 90, 180, 270, 360] }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                        />

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r-2 border-t-2 border-[#D9A94A]"
                        />

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b-2 border-l-2 border-[#D9A94A]"
                        />

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                        />

                        <motion.div
                            animate={{
                                y: [0, -8, 0],
                                rotate: [0, 8, 0],
                            }}
                            transition={floatingShapeTransition}
                            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F3EAFB] to-[#FDF5F3] text-[#59349A] ring-1 ring-inset ring-white"
                        >
                            <Compass size={27} />
                        </motion.div>

                        <p className="text-lg font-semibold leading-8 text-[#401047] sm:text-xl">
                            &ldquo;We&apos;re building the marketplace we
                            always wished existed — one where creators keep
                            their focus on creating, and buyers never worry
                            about what they&apos;re downloading.&rdquo;
                        </p>

                        <div className="mt-6 flex items-center gap-3 border-t border-[#E8CFF0] pt-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#59349A] to-[#401047] text-xs font-bold text-white">
                                AR
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#401047]">
                                    Ayesha Rahman
                                </p>
                                <p className="text-xs text-[#77718B]">
                                    Co-founder & CEO, PixelMart
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </SectionShell>

            {/* -------------------------------- Values -------------------------------- */}
            <section className="relative overflow-hidden border-t border-[#E8CFF0] bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

                {/* Large rotating geometric decoration */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 45,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-[4rem] border border-[#8F51EA]/15"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{
                        rotate: -360,
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        rotate: {
                            duration: 35,
                            repeat: Infinity,
                            ease: "linear",
                        },
                        scale: {
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        },
                    }}
                    className="pointer-events-none absolute -left-20 bottom-10 h-48 w-48 rounded-full border border-dashed border-[#D9A94A]/30"
                    aria-hidden="true"
                />

                {/* Floating decorative shapes */}
                <motion.div
                    animate={{ y: [0, -18, 0], rotate: [0, 45, 0] }}
                    transition={floatingShapeTransition}
                    className="pointer-events-none absolute left-5 top-24 h-5 w-5 rotate-45 bg-[#D9A94A]/30"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{ y: [0, 18, 0], rotate: [0, -45, 0] }}
                    transition={{
                        ...floatingShapeTransition,
                        duration: 7,
                    }}
                    className="pointer-events-none absolute bottom-24 right-10 h-7 w-7 rounded-lg border border-[#8F51EA]/30"
                    aria-hidden="true"
                />

                <div className="relative mx-auto max-w-7xl">
                    {/* Section Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mx-auto mb-12 max-w-2xl text-center"
                    >
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                            <Sparkles size={14} />
                            What Makes Us Different
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                            More Than a Marketplace.{" "}
                            <span className="text-[#D9A94A]">
                                A Creative Community.
                            </span>
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                            Everything we build comes back to one simple idea:
                            making digital creativity easier, safer, and more rewarding for everyone.
                        </p>
                    </motion.div>

                    {/* Value Cards */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={containerVariants}
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <motion.div
                                    key={value.number}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.02,
                                        transition: { duration: 0.25 },
                                    }}
                                    className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 text-center transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl"
                                >
                                    {/* Animated top accent */}
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.8,
                                            delay: Number(value.number) * 0.1,
                                        }}
                                        className={`absolute left-0 right-0 top-0 h-1 origin-left ${value.accent}`}
                                    />

                                    <motion.div
                                        whileHover={{
                                            scale: 1.12,
                                            rotate: 8,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className={`relative mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white ${value.iconBg} ${value.iconColor} shadow-md ring-1 ring-[#E8CFF0]`}
                                    >
                                        <motion.div
                                            animate={{
                                                y: [0, -5, 0],
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: Number(value.number) * 0.2,
                                            }}
                                        >
                                            <Icon size={38} strokeWidth={1.7} />
                                        </motion.div>
                                    </motion.div>

                                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F51EA]">
                                        PixelMart Value {value.number}
                                    </span>

                                    <h3 className="mt-2 text-lg font-bold text-[#401047] transition-colors group-hover:text-[#59349A]">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#77718B]">
                                        {value.description}
                                    </p>

                                    <div className="mt-6 flex items-center justify-center gap-1.5">
                                        <span className={`h-1.5 w-1.5 rounded-full ${value.accent}`} />
                                        <motion.span
                                            initial={{ width: 20 }}
                                            whileInView={{ width: 36 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.7 }}
                                            className="h-1.5 rounded-full bg-[#E8CFF0] group-hover:bg-[#8F51EA]"
                                        />
                                        <span className={`h-1.5 w-1.5 rounded-full ${value.accent}`} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ------------------------------ How it works ----------------------------- */}
            <section className="relative overflow-hidden border-t border-[#E8CFF0] bg-[#FDF5F3] px-4 py-16 md:py-24">

                {/* Moving background rings */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 50,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full border border-[#8F51EA]/15"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full border border-dashed border-[#D9A94A]/25"
                    aria-hidden="true"
                />

                <div className="relative mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <Eyebrow>How It Works</Eyebrow>

                        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-[#401047] sm:text-4xl">
                            Simple for creators. Effortless for buyers.
                        </h2>
                    </motion.div>

                    <div className="mt-12 grid gap-6 lg:grid-cols-2">

                        {/* For creators */}
                        <motion.div
                            initial={{ opacity: 0, x: -55 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            whileHover={{ y: -5 }}
                            className="rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-9"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]"
                                >
                                    <Store size={21} />
                                </motion.div>

                                <h3 className="text-xl font-extrabold text-[#401047]">
                                    For Creators
                                </h3>
                            </div>

                            <motion.ol
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={containerVariants}
                                className="space-y-5"
                            >
                                {creatorSteps.map((step) => {
                                    const Icon = step.icon;

                                    return (
                                        <motion.li
                                            key={step.number}
                                            variants={itemVariants}
                                            whileHover={{ x: 5 }}
                                            className="flex gap-4 rounded-2xl border border-[#E8CFF0] bg-[#FFFCFB] p-4 transition-colors hover:border-[#8F51EA]"
                                        >
                                            <motion.div
                                                whileHover={{ rotate: 8, scale: 1.1 }}
                                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#401047] text-white"
                                            >
                                                <Icon size={19} />
                                            </motion.div>

                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-wider text-[#BE3984]">
                                                    Step {step.number}
                                                </p>
                                                <h4 className="mt-1 font-bold text-[#401047]">
                                                    {step.title}
                                                </h4>
                                                <p className="mt-1 text-sm leading-6 text-[#77718B]">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </motion.li>
                                    );
                                })}
                            </motion.ol>
                        </motion.div>

                        {/* For buyers */}
                        <motion.div
                            initial={{ opacity: 0, x: 55 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            whileHover={{ y: -5 }}
                            className="rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-9"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: -10, scale: 1.1 }}
                                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBEBD9] text-[#C58A32]"
                                >
                                    <ShoppingBag size={21} />
                                </motion.div>

                                <h3 className="text-xl font-extrabold text-[#401047]">
                                    For Buyers
                                </h3>
                            </div>

                            <motion.ol
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={containerVariants}
                                className="space-y-5"
                            >
                                {buyerSteps.map((step) => {
                                    const Icon = step.icon;

                                    return (
                                        <motion.li
                                            key={step.number}
                                            variants={itemVariants}
                                            whileHover={{ x: 5 }}
                                            className="flex gap-4 rounded-2xl border border-[#E8CFF0] bg-[#FFFCFB] p-4 transition-colors hover:border-[#8F51EA]"
                                        >
                                            <motion.div
                                                whileHover={{ rotate: -8, scale: 1.1 }}
                                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#401047] text-white"
                                            >
                                                <Icon size={19} />
                                            </motion.div>

                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-wider text-[#BE3984]">
                                                    Step {step.number}
                                                </p>
                                                <h4 className="mt-1 font-bold text-[#401047]">
                                                    {step.title}
                                                </h4>
                                                <p className="mt-1 text-sm leading-6 text-[#77718B]">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </motion.li>
                                    );
                                })}
                            </motion.ol>

                            <p className="mt-6 rounded-2xl bg-[#FDF5F3] p-4 text-sm leading-6 text-[#77718B]">
                                Purchases appear instantly in your buyer
                                dashboard, along with every file you own —
                                re-download them whenever you need.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* -------------------------------- Stats --------------------------------- */}
            <section className="relative isolate overflow-hidden border-t border-[#E8CFF0] bg-[#401047] px-4 py-14">

                {/* Moving gradient glow */}
                <motion.div
                    animate={{
                        x: ["-20%", "20%", "-20%"],
                        opacity: [0.2, 0.45, 0.2],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute left-1/4 top-0 h-48 w-96 rounded-full bg-[#8F51EA]/30 blur-[80px]"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 50,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10"
                    aria-hidden="true"
                />

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="relative mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            variants={itemVariants}
                            whileHover={{
                                y: -8,
                                scale: 1.03,
                            }}
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#D9A94A]/50 hover:bg-white/10"
                        >
                            <motion.p
                                initial={{ opacity: 0, scale: 0.7 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.12,
                                    type: "spring",
                                    stiffness: 120,
                                }}
                                className="text-3xl font-black text-[#F3EAFB] sm:text-4xl"
                            >
                                {stat.value}
                            </motion.p>

                            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#E8CFF0]">
                                {stat.label}
                            </p>

                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: 36 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.12,
                                }}
                                className="mx-auto mt-4 h-0.5 rounded-full bg-[#D9A94A]"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* --------------------------------- Team --------------------------------- */}
            <section className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">

                {/* Geometric background decoration */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.08, 1],
                    }}
                    transition={{
                        rotate: {
                            duration: 45,
                            repeat: Infinity,
                            ease: "linear",
                        },
                        scale: {
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                        },
                    }}
                    className="pointer-events-none absolute -left-28 top-20 h-64 w-64 rounded-[4rem] border border-[#8F51EA]/15"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{
                        rotate: -360,
                        y: [0, 20, 0],
                    }}
                    transition={{
                        rotate: {
                            duration: 40,
                            repeat: Infinity,
                            ease: "linear",
                        },
                        y: {
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        },
                    }}
                    className="pointer-events-none absolute -right-20 bottom-10 h-48 w-48 rounded-full border border-dashed border-[#D9A94A]/30"
                    aria-hidden="true"
                />

                <div className="relative mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <Eyebrow>The Team</Eyebrow>

                        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-[#401047] sm:text-4xl">
                            Small team, big marketplace energy.
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77718B] sm:text-base">
                            We&apos;re designers, engineers, and community
                            builders who use PixelMart ourselves.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={containerVariants}
                        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                variants={itemVariants}
                                whileHover={{
                                    y: -10,
                                    transition: { duration: 0.3 },
                                }}
                                className="group relative overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-7 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl"
                            >
                                {/* Card top accent */}
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.15,
                                    }}
                                    className={`absolute left-0 right-0 top-0 h-1 origin-left bg-gradient-to-r ${member.color}`}
                                />

                                <motion.div
                                    animate={{
                                        y: [0, -5, 0],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: index * 0.4,
                                    }}
                                    whileHover={{
                                        rotate: 8,
                                        scale: 1.1,
                                    }}
                                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} text-lg font-black text-white shadow-lg shadow-[#59349A]/20`}
                                >
                                    {member.initials}
                                </motion.div>

                                <h3 className="mt-5 font-extrabold text-[#401047]">
                                    {member.name}
                                </h3>

                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#BE3984]">
                                    {member.role}
                                </p>

                                <p className="mt-3 text-sm leading-6 text-[#77718B]">
                                    {member.bio}
                                </p>

                                <div className="mt-4 flex justify-center gap-1">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <motion.span
                                            key={i}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: index * 0.1 + i * 0.08,
                                                type: "spring",
                                                stiffness: 200,
                                            }}
                                        >
                                            <Star
                                                size={14}
                                                className="fill-[#D9A94A] text-[#D9A94A]"
                                            />
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ---------------------------------- CTA --------------------------------- */}
            <section className="relative isolate flex items-center overflow-hidden bg-[#FDF5F3] px-4 py-20 sm:px-8 lg:px-16">

                {/* Rotating geometric ornaments */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 35,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full border border-[#E8CFF0]"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="pointer-events-none absolute -right-20 bottom-6 h-40 w-40 rounded-full border border-dashed border-[#D9A94A]/40"
                    aria-hidden="true"
                />

                {/* Floating decorative squares */}
                <motion.div
                    animate={{
                        y: [0, -15, 0],
                        rotate: [0, 45, 0],
                    }}
                    transition={floatingShapeTransition}
                    className="pointer-events-none absolute right-16 top-14 h-5 w-5 rotate-45 bg-[#D9A94A]/40"
                    aria-hidden="true"
                />

                <motion.div
                    animate={{
                        y: [0, 15, 0],
                        rotate: [0, -45, 0],
                    }}
                    transition={{
                        ...floatingShapeTransition,
                        duration: 7,
                    }}
                    className="pointer-events-none absolute bottom-20 left-20 h-5 w-5 rounded-md border border-[#8F51EA]/40"
                    aria-hidden="true"
                />

                <div className="relative mx-auto w-full max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 45, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.9,
                            ease: "easeOut",
                        }}
                        whileHover={{ y: -6 }}
                        className="group relative mx-auto max-w-5xl transition-all duration-300"
                    >
                        {/* Spotlight Glow */}
                        <motion.div
                            animate={{
                                scale: [1, 1.12, 1],
                                opacity: [0.45, 0.8, 0.45],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-full max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8CFF0]/55 blur-3xl"
                            aria-hidden="true"
                        />

                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.65, 0.3],
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9A94A]/15 blur-3xl"
                            aria-hidden="true"
                        />

                        {/* Animated corner accents */}
                        <span
                            className="pointer-events-none absolute -left-3 -top-3 z-20 h-7 w-7 border-l-2 border-t-2 border-[#D9A94A]"
                        />

                        <span className="pointer-events-none absolute -right-3 -top-3 z-20 h-7 w-7 border-r-2 border-t-2 border-[#D9A94A]" />

                        <span className="pointer-events-none absolute -bottom-3 -left-3 z-20 h-7 w-7 border-b-2 border-l-2 border-[#D9A94A]" />

                        <span className="pointer-events-none absolute -bottom-3 -right-3 z-20 h-7 w-7 border-b-2 border-r-2 border-[#D9A94A]" />

                        {/* White CTA Card */}
                        <div className="relative z-10 rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 text-center shadow-[0_20px_50px_-30px_rgba(64,16,71,0.35)] transition-all duration-300 hover:border-[#8F51EA] hover:shadow-[0_28px_60px_-28px_rgba(64,16,71,0.4)] sm:p-10 md:p-12">

                            {/* Animated Icon */}
                            <motion.div
                                animate={{
                                    y: [0, -8, 0],
                                    rotate: [0, 8, -8, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                whileHover={{ scale: 1.1 }}
                                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8CFF0] to-[#F6E7F7] text-[#59349A] ring-1 ring-inset ring-white/80 transition-all duration-300 group-hover:from-[#401047] group-hover:to-[#59349A] group-hover:text-white"
                            >
                                <Users size={28} strokeWidth={1.8} />
                            </motion.div>

                            {/* Heading */}
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.15 }}
                                className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-[#401047] sm:text-4xl"
                            >
                                Ready to explore what creators have built?
                            </motion.h2>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.25 }}
                                className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77718B] sm:text-base"
                            >
                                Browse thousands of digital products, or start
                                selling your own in just a few steps.
                            </motion.p>

                            {/* Action Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.35 }}
                                className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"
                            >
                                <motion.div
                                    whileHover={{ y: -5, scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <Link
                                        href="/products"
                                        className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#401047]/20 transition-all duration-300 hover:bg-[#59349A] hover:shadow-xl"
                                    >
                                        <ShoppingBag size={17} />
                                        Explore Products

                                        <ArrowRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover/btn:translate-x-1"
                                        />
                                    </Link>
                                </motion.div>

                                <motion.div
                                    whileHover={{ y: -5, scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <Link
                                        href="/register"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-semibold text-[#59349A] shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3] hover:shadow-md"
                                    >
                                        <Rocket size={17} />
                                        Join PixelMart
                                    </Link>
                                </motion.div>
                            </motion.div>

                            {/* Animated Bottom Accent */}
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: 96 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.9,
                                    delay: 0.4,
                                    ease: "easeOut",
                                }}
                                className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default AboutContent;
