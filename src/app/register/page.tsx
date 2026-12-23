"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
    UserRound,
    Mail,
    LockKeyhole,
    ImagePlus,
    ArrowRight,
    Sparkles,
    Eye,
    EyeOff,
    Palette,
    Search,
    Users,
    Rocket,
    Star,
    ShieldCheck,
    WandSparkles,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

/**
 * Reads ?callbackURL= from the current URL, only accepting same-origin
 * paths so a crafted link can never bounce users off-site after auth.
 */
const readSafeCallbackURL = (): string | null => {
    if (typeof window === "undefined") return null;

    const value = new URLSearchParams(window.location.search).get(
        "callbackURL"
    );

    if (!value || !value.startsWith("/") || value.startsWith("//")) {
        return null;
    }

    if (value === "/login" || value === "/register") {
        return null;
    }

    return value;
};

const subscribeToLocation = () => () => {};

/**
 * Reactive ?callbackURL= read that works during SSR/hydration without
 * needing setState inside an effect.
 */
const useCallbackURL = (): string | null =>
    useSyncExternalStore(
        subscribeToLocation,
        () => readSafeCallbackURL(),
        () => null
    );

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: "easeOut" as const,
        },
    },
};

const features = [
    {
        title: "Discover",
        description: "Explore amazing digital products.",
        icon: Search,
    },
    {
        title: "Create",
        description: "Share your creative resources.",
        icon: Palette,
    },
    {
        title: "Connect",
        description: "Meet talented digital creators.",
        icon: Users,
    },
    {
        title: "Grow",
        description: "Build your creative journey.",
        icon: Rocket,
    },
];

const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: "", color: "" };

    let score = 0;

    if (pwd.length >= 6) score++;
    if (pwd.length >= 10) score++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
    if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score++;

    const levels = [
        { label: "Too weak", color: "#E06A5F" },
        { label: "Fair", color: "#D9A94A" },
        { label: "Good", color: "#8F51EA" },
        { label: "Strong", color: "#401047" },
    ];

    const clamped = Math.min(score, 4);
    const level = levels[clamped - 1] ?? levels[0];

    return {
        score: clamped,
        label: level.label,
        color: level.color,
    };
};

const RegisterPage = () => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const callbackURL = useCallbackURL();

    const strength = getPasswordStrength(password);

    // Already signed in? Leave the auth page — honor ?callbackURL= when
    // present, otherwise go to the buyer dashboard.
    useEffect(() => {
        if (isPending || !session?.user) return;

        router.replace(readSafeCallbackURL() ?? "/dashboard/buyer");
    }, [isPending, session, router]);

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            password.length < 6
        ) {
            const message =
                "Password must contain uppercase, lowercase, and at least 6 characters.";

            setError(message);
            toast.error(message);
            return;
        }

        try {
            setLoading(true);

            const { error: registerError } = await authClient.signUp.email({
                name,
                email,
                password,
                image,
            });

            if (registerError) {
                const message =
                    registerError.message ||
                    "Registration failed. Please try again.";

                setError(message);
                toast.error(message);
                return;
            }

            toast.success("Account created successfully!");
            // Better Auth signs the user in on signup; go straight to the
            // intended destination (or the buyer dashboard). The proxy sends
            // guests back through login if no session cookie was set.
            router.push(readSafeCallbackURL() ?? "/dashboard/buyer");
        } catch {
            const message = "Something went wrong. Please try again.";

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#FDF5F3] px-5 py-16 sm:px-8 lg:px-16">

            {/* Soft Dot Texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Decorative Rings & Dots */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full border border-[#E8CFF0]"
            />

            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 bottom-16 h-48 w-48 rounded-full border border-[#E8CFF0]"
            />

            <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[18%] top-12 h-2.5 w-2.5 rounded-full bg-[#D9A94A]/70"
            />

            <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 left-[12%] h-2 w-2 rounded-full bg-[#8F51EA]/50"
            />

            {/* Animated Background Glows */}
            <motion.div
                animate={{
                    y: [0, -35, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-[#E8CFF0]/70 blur-3xl"
            />

            <motion.div
                animate={{
                    y: [0, 30, 0],
                    x: [0, -20, 0],
                    scale: [1, 1.12, 1],
                }}
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -bottom-16 -left-20 h-64 w-64 rounded-full bg-[#8F51EA]/12 blur-3xl"
            />

            <motion.div
                animate={{
                    y: [0, -15, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute left-[46%] top-[12%] hidden text-[#59349A]/15 lg:block"
            >
                <Sparkles size={48} />
            </motion.div>

            <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="hidden lg:block"
                >
                    {/* Animated Icon */}
                    <motion.div
                        animate={{
                            y: [0, -12, 0],
                            rotate: [0, 8, -8, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#59349A] to-[#401047] text-white shadow-xl shadow-[#59349A]/25 ring-1 ring-inset ring-white/15"
                    >
                        <WandSparkles size={32} />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.6 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
                    >
                        <Sparkles size={14} className="text-[#D9A94A]" />
                        Welcome to PixelMart
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        className="mb-6 text-5xl font-extrabold leading-tight text-[#401047] xl:text-6xl"
                    >
                        Your Creative Journey{" "}
                        <span className="bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#BE3984] bg-clip-text text-transparent">
                            Starts Here.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.7 }}
                        className="max-w-lg text-lg leading-8 text-[#77718B]"
                    >
                        Join PixelMart and discover a world of digital
                        creativity. Find amazing resources, explore new
                        ideas, and grow with a community of creators.
                    </motion.p>

                    {/* Feature Cards */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-10 grid grid-cols-2 gap-4"
                    >
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -9,
                                        scale: 1.04,
                                        boxShadow:
                                            "0px 15px 30px rgba(89,52,154,0.12)",
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="group rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm transition-colors duration-300 hover:border-[#8F51EA]"
                                >
                                    <motion.div
                                        whileHover={{
                                            rotate: [0, -12, 12, 0],
                                            scale: 1.2,
                                        }}
                                        transition={{ duration: 0.4 }}
                                        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F3EAFB] to-[#FDF5F3] text-[#59349A] ring-1 ring-inset ring-white"
                                    >
                                        <Icon size={23} />
                                    </motion.div>

                                    <h3 className="mb-2 font-bold text-[#401047]">
                                        {feature.title}
                                    </h3>

                                    <p className="text-sm leading-6 text-[#77718B]">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Bottom Trust Information */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.7 }}
                        className="mt-8 flex flex-wrap items-center gap-3"
                    >
                        <div className="flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm text-[#77718B] shadow-sm">
                            <ShieldCheck size={18} className="text-[#59349A]" />
                            <span>Secure Platform</span>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm text-[#77718B] shadow-sm">
                            <Star size={18} className="text-[#D9A94A]" />
                            <span>Creative Community</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Registration Form */}
                <div className="relative mx-auto w-full max-w-lg">

                    {/* Soft Glow Behind the Card */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.25rem] bg-[#E8CFF0]/55 blur-2xl"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 h-32 w-56 -translate-x-1/2 rounded-full bg-[#D9A94A]/12 blur-2xl"
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 80,
                            scale: 0.88,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative w-full rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 shadow-[0_30px_70px_-40px_rgba(64,16,71,0.45)] sm:p-10"
                    >
                        {/* Gold Corner Accents */}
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

                        {/* Form Heading */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="mb-8 text-center"
                        >
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F3EAFB] to-[#FDF5F3] text-[#59349A] shadow-sm ring-1 ring-inset ring-white">
                                <UserRound size={31} />
                            </div>

                            <h2 className="text-3xl font-extrabold text-[#401047]">
                                Create Account
                            </h2>

                            <p className="mt-3 text-sm text-[#77718B]">
                                Join PixelMart and start exploring.
                            </p>
                        </motion.div>

                        {/* Registration Form */}
                        <motion.form
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            onSubmit={handleRegister}
                            className="space-y-5"
                        >

                            {/* Full Name */}
                            <motion.div variants={itemVariants}>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Full Name
                                </label>

                                <div className="group flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition duration-300 focus-within:-translate-y-1 focus-within:border-[#8F51EA] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#59349A]/10 focus-within:ring-4 focus-within:ring-[#8F51EA]/10">
                                    <motion.div
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        className="text-[#59349A]"
                                    >
                                        <UserRound size={19} />
                                    </motion.div>

                                    <input
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        autoComplete="name"
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
                                    />
                                </div>
                            </motion.div>

                            {/* Email */}
                            <motion.div variants={itemVariants}>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Email Address
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition duration-300 focus-within:-translate-y-1 focus-within:border-[#8F51EA] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#59349A]/10 focus-within:ring-4 focus-within:ring-[#8F51EA]/10">
                                    <motion.div
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        className="text-[#59349A]"
                                    >
                                        <Mail size={19} />
                                    </motion.div>

                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
                                    />
                                </div>
                            </motion.div>

                            {/* Profile Photo */}
                            <motion.div variants={itemVariants}>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Profile Photo URL
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition duration-300 focus-within:-translate-y-1 focus-within:border-[#8F51EA] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#59349A]/10 focus-within:ring-4 focus-within:ring-[#8F51EA]/10">
                                    <motion.div
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        className="text-[#59349A]"
                                    >
                                        <ImagePlus size={19} />
                                    </motion.div>

                                    <input
                                        type="url"
                                        placeholder="https://example.com/photo.jpg"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        required
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
                                    />
                                </div>
                            </motion.div>

                            {/* Password */}
                            <motion.div variants={itemVariants}>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Password
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition duration-300 focus-within:-translate-y-1 focus-within:border-[#8F51EA] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#59349A]/10 focus-within:ring-4 focus-within:ring-[#8F51EA]/10">
                                    <motion.div
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        className="text-[#59349A]"
                                    >
                                        <LockKeyhole size={19} />
                                    </motion.div>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a strong password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                        autoComplete="new-password"
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
                                    />

                                    <motion.button
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="rounded-lg p-1.5 text-[#77718B] transition hover:bg-[#F3EAFB] hover:text-[#59349A]"
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </motion.button>
                                </div>

                                <p className="mt-2 text-xs leading-5 text-[#77718B]">
                                    At least 6 characters, including uppercase
                                    and lowercase letters.
                                </p>

                                {/* Password Strength Meter */}
                                {password.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-3"
                                    >
                                        <div className="flex gap-1.5">
                                            {[0, 1, 2, 3].map((i) => (
                                                <span
                                                    key={i}
                                                    className="h-1.5 flex-1 rounded-full transition-all duration-300"
                                                    style={{
                                                        backgroundColor:
                                                            i < strength.score
                                                                ? strength.color
                                                                : "#E8CFF0",
                                                    }}
                                                />
                                            ))}
                                        </div>

                                        <p
                                            className="mt-1.5 text-xs font-semibold"
                                            style={{ color: strength.color }}
                                        >
                                            {strength.label}
                                        </p>
                                    </motion.div>
                                )}
                            </motion.div>

                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="rounded-xl border border-red-200 border-l-4 border-l-red-400 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
                                >
                                    {error}
                                </motion.div>
                            )}

                            {/* Register Button */}
                            <motion.button
                                whileHover={{
                                    scale: 1.035,
                                    y: -4,
                                    boxShadow:
                                        "0px 12px 25px rgba(89,52,154,0.25)",
                                }}
                                whileTap={{
                                    scale: 0.96,
                                    y: 0,
                                }}
                                type="submit"
                                disabled={loading}
                                className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#59349A] to-[#401047] py-4 font-bold text-white shadow-lg shadow-[#59349A]/25 transition-all hover:from-[#6B41B5] hover:to-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {/* Button Sheen */}
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-full"
                                />

                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        Create Account
                                        <motion.span
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{
                                                duration: 1.3,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <ArrowRight size={20} />
                                        </motion.span>
                                    </>
                                )}
                            </motion.button>
                        </motion.form>

                        {/* Login Link */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.6 }}
                            className="mt-7 text-center text-sm text-[#77718B]"
                        >
                            Already have an account?{" "}
                            <Link
                                href={
                                    callbackURL
                                        ? `/login?callbackURL=${encodeURIComponent(callbackURL)}`
                                        : "/login"
                                }
                                className="font-bold text-[#59349A] underline-offset-4 transition hover:text-[#BE3984] hover:underline"
                            >
                                Login
                            </Link>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="mt-5 text-center text-xs leading-5 text-[#A69AAF]"
                        >
                            By creating an account, you agree to our{" "}
                            <Link
                                href="/terms"
                                className="font-semibold text-[#59349A] underline-offset-4 transition hover:text-[#BE3984] hover:underline"
                            >
                                Terms &amp; Conditions
                            </Link>{" "}
                            and{" "}
                            <Link
                                href="/privacy-policy"
                                className="font-semibold text-[#59349A] underline-offset-4 transition hover:text-[#BE3984] hover:underline"
                            >
                                Privacy Policy
                            </Link>
                            .
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default RegisterPage;