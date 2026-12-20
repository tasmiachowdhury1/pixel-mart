"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Store,
    CheckCircle2,
    Clock,
    XCircle,
    ArrowRight,
    Loader2,
    ShieldCheck,
    Sparkles,
    PenLine,
    Rocket,
    TrendingUp,
    Gem,
    Orbit,
    Layers,
    Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

interface SellerApplication {
    storeName: string;
    storeDescription: string;
    status: "pending" | "approved" | "rejected";
    rejectionReason?: string;
    submittedAt?: string;
}

const benefits = [
    {
        icon: Store,
        title: "Your Own Storefront",
        description:
            "Showcase your digital products in a polished store that carries your name and your brand.",
        accent: "from-[#E8CFF0] to-[#F6E7F7]",
        iconColor: "text-[#59349A]",
    },
    {
        icon: ShieldCheck,
        title: "Secure Marketplace",
        description:
            "Sell with confidence through a protected marketplace built for digital creators.",
        accent: "from-[#FBEBD9] to-[#FDF5F3]",
        iconColor: "text-[#C58A32]",
    },
    {
        icon: TrendingUp,
        title: "Grow Your Audience",
        description:
            "Reach buyers actively searching for templates, graphics, UI kits and creative assets.",
        accent: "from-[#F8E5EF] to-[#FDF5F3]",
        iconColor: "text-[#BE3984]",
    },
];

const steps = [
    {
        number: "01",
        icon: PenLine,
        title: "Apply",
        description: "Tell us about your store and the products you plan to sell.",
    },
    {
        number: "02",
        icon: Clock,
        title: "Review",
        description: "Our admin team reviews your application carefully.",
    },
    {
        number: "03",
        icon: Rocket,
        title: "Start Selling",
        description: "Get approved and launch your creative business.",
    },
];

const stats = [
    { value: "Simple", label: "Application Process" },
    { value: "Secure", label: "Seller Marketplace" },
    { value: "Your Store", label: "Your Creative Brand" },
];

/* ---------------------------------- Shell --------------------------------- */

function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <section className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">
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

            {/* Decorative rings */}
            <motion.span
                animate={{ rotate: 360 }}
                transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-56 w-56 rounded-full border border-[#E8CFF0]"
                aria-hidden="true"
            />

            <motion.span
                animate={{ rotate: -360 }}
                transition={{
                    duration: 38,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute -right-16 top-24 -z-10 h-40 w-40 rounded-full border border-[#E8CFF0]"
                aria-hidden="true"
            />

            {/* Floating dots */}
            <motion.span
                animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
                transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-1/4 top-16 -z-10 h-2.5 w-2.5 rounded-full bg-[#D9A94A]/70"
                aria-hidden="true"
            />

            <motion.span
                animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }}
                transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-1/4 bottom-24 -z-10 h-2 w-2 rounded-full bg-[#8F51EA]/50"
                aria-hidden="true"
            />

            {/* Floating decorative icons */}
            <motion.div
                animate={{
                    y: [0, -18, 0],
                    rotate: [0, 12, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-[8%] top-36 hidden text-[#D9A94A]/60 md:block"
                aria-hidden="true"
            >
                <Gem size={30} />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, 16, 0],
                    rotate: [0, -20, 0],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[9%] top-1/3 hidden text-[#8F51EA]/40 md:block"
                aria-hidden="true"
            >
                <Orbit size={34} />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, -14, 0],
                    rotate: [0, 15, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-32 right-[16%] hidden text-[#BE3984]/40 md:block"
                aria-hidden="true"
            >
                <Layers size={28} />
            </motion.div>

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 25, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-44 left-[12%] hidden text-[#D9A94A]/60 md:block"
                aria-hidden="true"
            >
                <Zap size={25} />
            </motion.div>

            <div className="relative mx-auto max-w-6xl">{children}</div>
        </section>
    );
}

/* ---------------------------------- Hero ---------------------------------- */

function PageHero() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto mb-14 max-w-3xl text-center"
        >
            <motion.span
                whileHover={{ scale: 1.05 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white/90 px-4 py-2 text-sm font-semibold text-[#59349A] shadow-sm"
            >
                <motion.span
                    animate={{ rotate: [0, 20, -20, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="flex"
                >
                    <Sparkles size={15} className="text-[#D9A94A]" />
                </motion.span>
                Seller Program
            </motion.span>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#171018] sm:text-5xl lg:text-[56px]">
                Turn Your Creativity Into{" "}
                <span className="text-[#D9A94A]">Income</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#77718B] sm:text-lg">
                Share your digital products with the world. Apply to become a
                PixelMart seller and start growing your creative business.
            </p>

            {/* Trust stats */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.7,
                    delay: 0.25,
                    ease: "easeOut",
                }}
                className="mx-auto mt-9 flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-5"
            >
                {stats.map((stat, index) => (
                    <div key={stat.value} className="flex items-center gap-8">
                        {index > 0 && (
                            <span className="h-9 w-px bg-[#E8CFF0]" />
                        )}

                        <div>
                            <p className="text-xl font-extrabold text-[#401047]">
                                {stat.value}
                            </p>
                            <p className="mt-1 text-xs text-[#77718B]">
                                {stat.label}
                            </p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    );
}

/* -------------------------------- Status Card ----------------------------- */

function StatusCard({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative isolate mx-auto max-w-2xl"
        >
            <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-[#E8CFF0]/50 blur-2xl"
                aria-hidden="true"
            />

            <span
                className="pointer-events-none absolute -left-3 -top-3 z-10 h-7 w-7 border-l-2 border-t-2 border-[#D9A94A]"
                aria-hidden="true"
            />

            <span
                className="pointer-events-none absolute -right-3 -top-3 z-10 h-7 w-7 border-r-2 border-t-2 border-[#D9A94A]"
                aria-hidden="true"
            />

            <span
                className="pointer-events-none absolute -bottom-3 -left-3 z-10 h-7 w-7 border-b-2 border-l-2 border-[#D9A94A]"
                aria-hidden="true"
            />

            <span
                className="pointer-events-none absolute -bottom-3 -right-3 z-10 h-7 w-7 border-b-2 border-r-2 border-[#D9A94A]"
                aria-hidden="true"
            />

            <div className="rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-8 text-center shadow-[0_20px_50px_-30px_rgba(64,16,71,0.35)] md:p-12">
                {children}
            </div>
        </motion.div>
    );
}

/* ----------------------------------- Page --------------------------------- */

export default function BecomeASellerPage() {
    const { data: session, isPending } = authClient.useSession();

    const [application, setApplication] =
        useState<SellerApplication | null>(null);

    const [storeName, setStoreName] = useState("");
    const [storeDescription, setStoreDescription] = useState("");
    const [applicationLoaded, setApplicationLoaded] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const userRole = (
        session?.user as
        | { role?: "buyer" | "seller" | "admin" }
        | undefined
    )?.role;

    const loading =
        isPending || (!!session?.user && !applicationLoaded);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

    useEffect(() => {
        if (isPending) return;

        if (!session?.user) {
            return;
        }

        const fetchApplication = async () => {
            try {
                const response = await fetch(
                    `${apiUrl}/api/sellers/my-application`,
                    {
                        credentials: "include",
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to load application."
                    );
                }

                setApplication(result.data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong."
                );
            } finally {
                setApplicationLoaded(true);
            }
        };

        fetchApplication();
    }, [session, isPending, apiUrl]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!storeName.trim() || !storeDescription.trim()) {
            toast.error("Please fill in all fields.");
            return;
        }

        setSubmitting(true);

        try {
            const response = await fetch(`${apiUrl}/api/sellers/apply`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    storeName,
                    storeDescription,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Application submission failed."
                );
            }

            setApplication(result.data);
            setStoreName("");
            setStoreDescription("");

            toast.success("Seller application submitted successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (isPending || loading) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#FDF5F3]">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#401047] shadow-lg shadow-[#401047]/25"
                >
                    <Loader2 className="h-7 w-7 text-white" />
                </motion.div>

                <p className="text-sm font-semibold text-[#77718B]">
                    Loading the seller program…
                </p>
            </div>
        );
    }

    if (!session?.user) {
        return (
            <PageShell>
                <PageHero />

                <StatusCard>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8CFF0] to-[#F6E7F7] ring-1 ring-inset ring-white/80">
                        <Store className="h-8 w-8 text-[#59349A]" />
                    </div>

                    <h2 className="text-3xl font-bold text-[#401047]">
                        Welcome to the Seller Program
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-[#77718B]">
                        Please log in to your PixelMart account before applying
                        to become a seller.
                    </p>

                    <Link
                        href="/login?callbackURL=%2Fbecome-a-seller"
                        className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#401047] px-8 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(64,16,71,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-xl"
                    >
                        Log In to Continue

                        <motion.span
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ArrowRight size={18} />
                        </motion.span>
                    </Link>

                    <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]" />
                </StatusCard>
            </PageShell>
        );
    }

    if (userRole === "seller") {
        return (
            <PageShell>
                <PageHero />

                <StatusCard>
                    <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
                        <span className="absolute inset-0 animate-ping rounded-2xl bg-green-100/70" />

                        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-green-50 ring-1 ring-inset ring-white/80">
                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-[#401047]">
                        You&apos;re Already a Seller!
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-[#77718B]">
                        Your seller account is active. Visit your dashboard to
                        manage your products and sales.
                    </p>

                    <Link
                        href="/dashboard/seller"
                        className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#401047] px-8 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(64,16,71,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-xl"
                    >
                        Seller Dashboard

                        <motion.span
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ArrowRight size={18} />
                        </motion.span>
                    </Link>

                    <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]" />
                </StatusCard>
            </PageShell>
        );
    }

    if (application?.status === "pending") {
        return (
            <PageShell>
                <PageHero />

                <StatusCard>
                    <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
                        <span className="absolute inset-0 animate-ping rounded-2xl bg-amber-100/70" />

                        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50 ring-1 ring-inset ring-white/80">
                            <Clock className="h-8 w-8 text-amber-600" />
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-[#401047]">
                        Application Under Review
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-[#77718B]">
                        Your application for{" "}
                        <strong className="text-[#59349A]">
                            {application.storeName}
                        </strong>{" "}
                        has been submitted. Our admin team will review it.
                    </p>

                    <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-50 px-5 py-2 text-sm font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        Pending Approval
                    </span>

                    <p className="mt-6 text-xs text-[#A18BA5]">
                        We&apos;ll notify you as soon as your application is
                        reviewed.
                    </p>

                    <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]" />
                </StatusCard>
            </PageShell>
        );
    }

    if (application?.status === "approved") {
        return (
            <PageShell>
                <PageHero />

                <StatusCard>
                    <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
                        <span className="absolute inset-0 animate-ping rounded-2xl bg-green-100/70" />

                        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-green-50 ring-1 ring-inset ring-white/80">
                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-[#401047]">
                        Application Approved!
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-[#77718B]">
                        Congratulations! Your seller application has been
                        approved and your storefront for{" "}
                        <strong className="text-[#59349A]">
                            {application.storeName}
                        </strong>{" "}
                        is ready.
                    </p>

                    <Link
                        href="/dashboard/seller"
                        className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#401047] px-8 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(64,16,71,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-xl"
                    >
                        Go to Seller Dashboard

                        <motion.span
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ArrowRight size={18} />
                        </motion.span>
                    </Link>

                    <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#E8CFF0] via-[#D9A94A] to-[#E8CFF0]" />
                </StatusCard>
            </PageShell>
        );
    }

    return (
        <PageShell>
            <PageHero />

            <div className="grid items-start gap-10 lg:grid-cols-2">
                {/* ---------------------------- Left column ---------------------------- */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.15 },
                        },
                    }}
                    className="space-y-8"
                >
                    {/* Benefits */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 24 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.6,
                                    ease: "easeOut",
                                },
                            },
                        }}
                    >
                        <h2 className="mb-5 text-2xl font-bold text-[#401047]">
                            Why Sell on{" "}
                            <span className="text-[#D9A94A]">PixelMart</span>?
                        </h2>

                        <div className="space-y-4">
                            {benefits.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, x: -25 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{
                                            once: true,
                                            amount: 0.3,
                                        }}
                                        whileHover={{
                                            y: -6,
                                            x: 4,
                                            scale: 1.01,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            ease: "easeOut",
                                        }}
                                        className="group flex gap-4 rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#8F51EA]/40 hover:shadow-xl hover:shadow-[#59349A]/10"
                                    >
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} ring-1 ring-inset ring-white/80 transition-all duration-300 group-hover:scale-105`}
                                        >
                                            <Icon
                                                size={23}
                                                className={item.iconColor}
                                            />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-[#401047]">
                                                {item.title}
                                            </h3>

                                            <p className="mt-1 text-sm leading-relaxed text-[#77718B]">
                                                {item.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* How it works */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 24 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.6,
                                    ease: "easeOut",
                                },
                            },
                        }}
                        className="rounded-3xl border border-[#E8CFF0] bg-white/70 p-6 backdrop-blur-sm"
                    >
                        <div className="mb-5 flex items-center gap-2">
                            <Sparkles size={16} className="text-[#D9A94A]" />
                            <h3 className="font-bold text-[#401047]">
                                How It Works
                            </h3>
                        </div>

                        <ol className="space-y-4">
                            {steps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <motion.li
                                        key={step.number}
                                        initial={{
                                            opacity: 0,
                                            x: -20,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.18,
                                        }}
                                        whileHover={{ x: 5 }}
                                        className="flex gap-4"
                                    >
                                        <div className="flex flex-col items-center">
                                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#401047] text-sm font-extrabold text-white">
                                                {step.number}
                                            </span>

                                            {index !== steps.length - 1 && (
                                                <span className="mt-1 w-px flex-1 border-l-2 border-dashed border-[#E8CFF0]" />
                                            )}
                                        </div>

                                        <div className="pb-1">
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-bold text-[#401047]">
                                                    {step.title}
                                                </h4>

                                                <Icon
                                                    size={15}
                                                    className="text-[#8F51EA]"
                                                />
                                            </div>

                                            <p className="mt-1 text-sm text-[#77718B]">
                                                {step.description}
                                            </p>
                                        </div>
                                    </motion.li>
                                );
                            })}
                        </ol>
                    </motion.div>

                    {/* Rejected notice */}
                    {application?.status === "rejected" && (
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-2 flex items-center gap-2 font-bold text-red-600">
                                <XCircle size={20} />
                                Previous Application Rejected
                            </div>

                            <p className="text-sm text-[#77718B]">
                                {application.rejectionReason ||
                                    "Your previous application was not approved. You can submit a new application."}
                            </p>
                        </motion.div>
                    )}
                </motion.div>

                {/* ---------------------------- Right column --------------------------- */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.7,
                        ease: "easeOut",
                    }}
                    className="relative isolate lg:sticky lg:top-24"
                >
                    {/* Glow behind the form */}
                    <div
                        className="pointer-events-none absolute -inset-8 -z-10 rounded-[48px] bg-[#E8CFF0]/60 blur-3xl"
                        aria-hidden="true"
                    />

                    {/* Gold corner accents */}
                    <span
                        className="pointer-events-none absolute -left-3 -top-3 z-10 h-7 w-7 border-l-2 border-t-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />

                    <span
                        className="pointer-events-none absolute -right-3 -top-3 z-10 h-7 w-7 border-r-2 border-t-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />

                    <span
                        className="pointer-events-none absolute -bottom-3 -left-3 z-10 h-7 w-7 border-b-2 border-l-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />

                    <span
                        className="pointer-events-none absolute -bottom-3 -right-3 z-10 h-7 w-7 border-b-2 border-r-2 border-[#D9A94A]"
                        aria-hidden="true"
                    />

                    <div className="rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 shadow-[0_20px_50px_-30px_rgba(64,16,71,0.35)] md:p-9">
                        <div className="mb-7 flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#401047] to-[#59349A] text-white shadow-lg shadow-[#401047]/25">
                                <motion.div
                                    animate={{
                                        rotate: [0, -8, 8, 0],
                                        scale: [1, 1.08, 1],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <PenLine size={22} />
                                </motion.div>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-[#401047]">
                                    Seller Application
                                </h2>

                                <p className="mt-1 text-sm text-[#77718B]">
                                    Tell us about your store before submitting
                                    your application.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label
                                    htmlFor="storeName"
                                    className="mb-2 flex items-center justify-between text-sm font-semibold text-[#401047]"
                                >
                                    Store Name

                                    <span className="text-xs font-normal text-[#A18BA5]">
                                        3–60 characters
                                    </span>
                                </label>

                                <input
                                    id="storeName"
                                    type="text"
                                    value={storeName}
                                    onChange={(e) =>
                                        setStoreName(e.target.value)
                                    }
                                    minLength={3}
                                    maxLength={60}
                                    placeholder="e.g. Pixel Studio"
                                    required
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-[#401047] shadow-sm outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="storeDescription"
                                    className="mb-2 flex items-center justify-between text-sm font-semibold text-[#401047]"
                                >
                                    Store Description

                                    <span
                                        className={`text-xs font-normal ${storeDescription.length > 900
                                            ? "text-amber-600"
                                            : storeDescription.length >= 20
                                                ? "text-green-600"
                                                : "text-[#A18BA5]"
                                            }`}
                                    >
                                        {storeDescription.length}/1000
                                    </span>
                                </label>

                                <textarea
                                    id="storeDescription"
                                    value={storeDescription}
                                    onChange={(e) =>
                                        setStoreDescription(e.target.value)
                                    }
                                    minLength={20}
                                    maxLength={1000}
                                    rows={6}
                                    placeholder="Describe your store and the types of digital products you plan to sell..."
                                    required
                                    className="w-full resize-none rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-[#401047] shadow-sm outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#401047] py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(64,16,71,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-xl disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2
                                            size={19}
                                            className="animate-spin"
                                        />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Application

                                        <motion.span
                                            whileHover={{ x: 5 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ArrowRight size={19} />
                                        </motion.span>
                                    </>
                                )}
                            </button>

                            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#77718B]">
                                <ShieldCheck
                                    size={14}
                                    className="text-[#8F51EA]"
                                />
                                Your application will be reviewed by the
                                PixelMart admin team.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </div>
        </PageShell>
    );
}