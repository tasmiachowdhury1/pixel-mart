"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    Compass,
    Download,
    HeartHandshake,
    Lightbulb,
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
        icon: Lightbulb,
        title: "Creativity First",
        description:
            "Every tool, template, and asset on PixelMart exists to help ideas ship faster — for creators and buyers alike.",
    },
    {
        icon: ShieldCheck,
        title: "Trust by Default",
        description:
            "Verified sellers, protected payments, and clear licensing so every download feels safe and fair.",
    },
    {
        icon: HeartHandshake,
        title: "Community Driven",
        description:
            "We grow when our creators grow. Reviews, earnings, and support all flow back to the people who build here.",
    },
    {
        icon: Zap,
        title: "Instant Delivery",
        description:
            "No waiting, no shipping. Purchased products land in your dashboard the moment payment is confirmed.",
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

function SectionShell({ children }: { children: React.ReactNode }) {
    return (
        <section className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">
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

            <motion.div
                animate={{ scale: [1, 1.15, 1], x: [0, 25, 0] }}
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-24 top-0 -z-10 h-[250px] w-[250px] rounded-full bg-[#E8CFF0]/60 blur-[65px]"
                aria-hidden="true"
            />

            <motion.div
                animate={{ scale: [1, 1.2, 1], y: [0, -25, 0] }}
                transition={{
                    duration: 13,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[280px] w-[280px] rounded-full bg-[#D9A94A]/12 blur-[70px]"
                aria-hidden="true"
            />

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
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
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
                        transition={{ duration: 0.7, delay: 0.15 }}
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
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
                    >
                        <Link
                            href="/products"
                            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#59349A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#59349A]"
                        >
                            <ShoppingBag size={17} />
                            Explore Products
                            <ArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/become-a-seller"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-bold text-[#59349A] transition-all duration-300 hover:-translate-y-1 hover:border-[#8F51EA] hover:shadow-lg hover:shadow-[#59349A]/10"
                        >
                            <Store size={17} />
                            Become a Seller
                        </Link>
                    </motion.div>
                </div>

                {/* -------------------------------- Mission ------------------------------- */}
                <div className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-14">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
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
                        initial={{ opacity: 0, y: 40, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        whileHover={{ y: -6 }}
                        className="relative rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-8 shadow-[0_30px_70px_-45px_rgba(64,16,71,0.45)] sm:p-10"
                    >
                        <span
                            aria-hidden="true"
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
                            animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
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
            <section className="relative overflow-hidden border-t border-[#E8CFF0] bg-white px-4 py-16 md:py-20">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <Eyebrow>What PixelMart Is</Eyebrow>

                        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-[#401047] sm:text-4xl">
                            One marketplace, built for both sides of the
                            deal.
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77718B] sm:text-base">
                            Sellers get a storefront and an audience.
                            Buyers get quality they can trust. PixelMart
                            handles everything in between.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <motion.div
                                    key={value.title}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -8,
                                        scale: 1.03,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-6 shadow-sm transition-colors duration-300 hover:border-[#8F51EA]"
                                >
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#59349A] shadow-sm ring-1 ring-inset ring-[#E8CFF0]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mb-2 font-bold text-[#401047]">
                                        {value.title}
                                    </h3>

                                    <p className="text-sm leading-6 text-[#77718B]">
                                        {value.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ------------------------------ How it works ----------------------------- */}
            <section className="relative overflow-hidden border-t border-[#E8CFF0] bg-[#FDF5F3] px-4 py-16 md:py-24">
                <div
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                        backgroundImage:
                            "radial-gradient(#E8CFF0 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 60% 55% at 50% 40%, black, transparent)",
                        maskImage:
                            "radial-gradient(ellipse 60% 55% at 50% 40%, black, transparent)",
                    }}
                    aria-hidden="true"
                />

                <div className="relative mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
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
                            initial={{ opacity: 0, x: -35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65 }}
                            className="rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm sm:p-9"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]">
                                    <Store size={21} />
                                </div>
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
                                            className="flex gap-4 rounded-2xl border border-[#E8CFF0] bg-[#FFFCFB] p-4"
                                        >
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#401047] text-white">
                                                <Icon size={19} />
                                            </div>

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
                            initial={{ opacity: 0, x: 35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65 }}
                            className="rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm sm:p-9"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBEBD9] text-[#C58A32]">
                                    <ShoppingBag size={21} />
                                </div>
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
                                            className="flex gap-4 rounded-2xl border border-[#E8CFF0] bg-[#FFFCFB] p-4"
                                        >
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#401047] text-white">
                                                <Icon size={19} />
                                            </div>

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
            <section className="border-t border-[#E8CFF0] bg-[#401047] px-4 py-14">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={itemVariants}
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
                        >
                            <p className="text-3xl font-black text-[#F3EAFB] sm:text-4xl">
                                {stat.value}
                            </p>
                            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#E8CFF0]">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* --------------------------------- Team --------------------------------- */}
            <section className="relative overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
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
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {team.map((member) => (
                            <motion.div
                                key={member.name}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.3 }}
                                className="rounded-3xl border border-[#E8CFF0] bg-white p-7 text-center shadow-sm"
                            >
                                <div
                                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} text-lg font-black text-white shadow-lg shadow-[#59349A]/20`}
                                >
                                    {member.initials}
                                </div>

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
                                        <Star
                                            key={i}
                                            size={14}
                                            className="fill-[#D9A94A] text-[#D9A94A]"
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ---------------------------------- CTA --------------------------------- */}
            <section className="px-4 pb-16 md:pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#E8CFF0] bg-gradient-to-r from-[#59349A] via-[#401047] to-[#401047] px-7 py-12 text-center shadow-[0_30px_70px_-45px_rgba(64,16,71,0.7)] sm:px-12"
                >
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.7, 0.35] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#8F51EA]/50 blur-3xl"
                        aria-hidden="true"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#BE3984]/40 blur-3xl"
                        aria-hidden="true"
                    />

                    <div className="relative">
                        <motion.div
                            animate={{ y: [0, -8, 0], rotate: [0, 12, 0] }}
                            transition={{
                                duration: 3.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F3EAFB] ring-1 ring-inset ring-white/20"
                        >
                            <Users size={26} />
                        </motion.div>

                        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
                            Ready to explore what creators have built?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#E8CFF0] sm:text-base">
                            Browse thousands of digital products, or start
                            selling your own in just a few steps.
                        </p>

                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/products"
                                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#401047] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <ShoppingBag size={17} />
                                Explore Products
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                            >
                                <Rocket size={17} />
                                Join PixelMart
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>
        </main>
    );
};

export default AboutContent;
