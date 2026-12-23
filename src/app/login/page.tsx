"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Mail,
    LockKeyhole,
    ArrowRight,
    Eye,
    EyeOff,
    Sparkles,
    Palette,
    Download,
    ShoppingBag,
    ShieldCheck,
    Shapes,
    Layers3,
    CircleDot,
    WandSparkles,
    UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

/**
 * Reads ?callbackURL= from the current URL, only accepting same-origin
 * paths so a crafted link can never bounce users off-site after login.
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

const dashboardHomeForRole = (role: string) => {
    if (role === "admin") return "/dashboard/admin";
    if (role === "seller") return "/dashboard/seller";
    return "/dashboard/buyer";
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
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut" as const,
        },
    },
};

const benefits = [
    {
        title: "Digital Marketplace",
        description: "Discover resources for every creative project.",
        icon: ShoppingBag,
    },
    {
        title: "Creative Freedom",
        description: "Find inspiration and bring ideas to life.",
        icon: Palette,
    },
    {
        title: "Instant Access",
        description: "Get your purchased digital products easily.",
        icon: Download,
    },
];

const LoginPage = () => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState("");
    const [loginMode, setLoginMode] = useState<"user" | "admin">("user");
    const callbackURL = useCallbackURL();

    // Already signed in? Leave the auth page — honor ?callbackURL= when
    // present, otherwise go to the user's role dashboard.
    useEffect(() => {
        if (isPending || !session?.user) return;

        const role = (session.user as { role?: string }).role || "buyer";

        router.replace(readSafeCallbackURL() ?? dashboardHomeForRole(role));
    }, [isPending, session, router]);

    // Email and password login
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const { error: loginError } = await authClient.signIn.email({
                email,
                password,
                callbackURL: "/",
            });

            if (loginError) {
                setError(
                    loginError.message ||
                    "Invalid email or password. Please try again."
                );
                return;
            }

            // Get the authenticated user's actual database role.
            const { data: sessionData, error: sessionError } =
                await authClient.getSession();

            if (sessionError || !sessionData?.user) {
                await authClient.signOut();
                setError("Unable to verify your account. Please try again.");
                return;
            }

            // `role` is added by our Better Auth plugin at runtime, but is
            // not part of the base session user type.
            const role = (sessionData.user as { role?: string }).role;

            // Admin Login is only available to actual administrators.
            if (loginMode === "admin" && role !== "admin") {
                await authClient.signOut();
                setError(
                    "Access denied. This account does not have administrator permissions."
                );
                return;
            }

            // Redirect according to the verified account role, honoring the
            // intended destination (?callbackURL=) for every role so
            // product/checkout flows return guests to where they started.
            const destination =
                readSafeCallbackURL() ?? dashboardHomeForRole(role ?? "");

            if (role === "admin" || role === "seller" || role === "buyer") {
                router.push(destination);
            } else {
                await authClient.signOut();
                setError("Your account role could not be verified.");
                return;
            }

            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Google login
    const handleGoogleLogin = async () => {
        setError("");

        try {
            setGoogleLoading(true);

            await authClient.signIn.social({
                provider: "google",
                callbackURL: "/auth/callback",
            });
        } catch {
            setError("Google login failed. Please try again.");
            setGoogleLoading(false);
        }
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#FDF5F3] px-5 py-16 sm:px-8 lg:px-16">

            {/* Background Grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, #E8CFF0 1px, transparent 1px), linear-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "65px 65px",
                    maskImage:
                        "radial-gradient(ellipse 75% 65% at 50% 50%, black, transparent)",
                }}
            />

            {/* Floating Geometric Decorations */}
            <motion.div
                animate={{
                    rotate: 360,
                    y: [0, -20, 0],
                }}
                transition={{
                    rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="pointer-events-none absolute -left-20 top-24 hidden h-64 w-64 rounded-[3rem] border-2 border-[#59349A]/15 lg:block"
            />

            <motion.div
                animate={{
                    rotate: -360,
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    rotate: { duration: 35, repeat: Infinity, ease: "linear" },
                    scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                }}
                className="pointer-events-none absolute -right-24 bottom-10 hidden h-72 w-72 rounded-full border-2 border-dashed border-[#D9A94A]/40 lg:block"
            />

            <motion.div
                animate={{
                    y: [0, -25, 0],
                    rotate: [0, 20, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[12%] top-20 text-[#BE3984]/25"
            >
                <Shapes size={45} strokeWidth={1.3} />
            </motion.div>

            <motion.div
                animate={{
                    x: [0, 15, 0],
                    y: [0, 20, 0],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-24 left-[10%] text-[#59349A]/20"
            >
                <Layers3 size={42} strokeWidth={1.3} />
            </motion.div>

            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-[45%] top-[12%] text-[#D9A94A]/60"
            >
                <CircleDot size={23} />
            </motion.div>

            {/* Background Glows */}
            <motion.div
                animate={{
                    x: [0, 30, 0],
                    y: [0, -25, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[5%] top-[30%] h-64 w-64 rounded-full bg-[#8F51EA]/10 blur-3xl"
            />

            <motion.div
                animate={{
                    x: [0, -25, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-[5%] left-[30%] h-64 w-64 rounded-full bg-[#BE3984]/10 blur-3xl"
            />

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
                    <motion.div
                        animate={{
                            y: [0, -12, 0],
                            rotate: [0, 8, -8, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="mb-7 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-[#59349A] text-white shadow-xl shadow-[#59349A]/20"
                    >
                        <WandSparkles size={31} />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.6 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
                    >
                        <Sparkles size={14} className="text-[#D9A94A]" />
                        Welcome Back to PixelMart
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        className="mb-6 text-5xl font-extrabold leading-tight text-[#401047] xl:text-6xl"
                    >
                        Your Next Creative Idea{" "}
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
                        Sign in to explore digital products, connect with
                        creators, and continue building something amazing.
                    </motion.p>

                    {/* Benefits */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-10 space-y-4"
                    >
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <motion.div
                                    key={benefit.title}
                                    variants={itemVariants}
                                    whileHover={{
                                        x: 10,
                                        scale: 1.02,
                                    }}
                                    className="group flex items-center gap-5 rounded-2xl border border-[#E8CFF0] bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:border-[#8F51EA] hover:shadow-lg hover:shadow-[#59349A]/10"
                                >
                                    <motion.div
                                        whileHover={{
                                            rotate: [0, -10, 10, 0],
                                            scale: 1.15,
                                        }}
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]"
                                    >
                                        <Icon size={24} />
                                    </motion.div>

                                    <div className="flex-1">
                                        <h3 className="font-bold text-[#401047]">
                                            {benefit.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-[#77718B]">
                                            {benefit.description}
                                        </p>
                                    </div>

                                    <span className="text-xs font-bold text-[#BE3984]">
                                        0{index + 1}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.7 }}
                        className="mt-8 flex items-center gap-3 text-sm text-[#77718B]"
                    >
                        <ShieldCheck size={19} className="text-[#59349A]" />
                        Your creative space is waiting for you.
                    </motion.div>
                </motion.div>

                {/* Login Form */}
                <div className="relative mx-auto w-full max-w-lg">

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.25rem] bg-[#E8CFF0]/55 blur-2xl"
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
                        {/* Gold Corner Details */}
                        <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]" />
                        <span className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r-2 border-t-2 border-[#D9A94A]" />
                        <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b-2 border-l-2 border-[#D9A94A]" />
                        <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]" />

                        {/* Heading */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="mb-7 text-center"
                        >
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A] shadow-sm">
                                {loginMode === "admin" ? (
                                    <ShieldCheck size={29} />
                                ) : (
                                    <LockKeyhole size={29} />
                                )}
                            </div>

                            <h2 className="text-3xl font-extrabold text-[#401047]">
                                {loginMode === "admin" ? "Admin Login" : "Welcome Back"}
                            </h2>

                            <p className="mt-3 text-sm text-[#77718B]">
                                {loginMode === "admin"
                                    ? "Sign in with your administrator account."
                                    : "Sign in to continue your PixelMart journey."}
                            </p>
                        </motion.div>

                        {/* Login Mode Selector */}
                        <div className="mb-7 grid grid-cols-2 rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] p-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMode("user");
                                    setError("");
                                }}
                                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition-all duration-300 ${loginMode === "user"
                                        ? "bg-white text-[#59349A] shadow-sm"
                                        : "text-[#77718B] hover:text-[#401047]"
                                    }`}
                            >
                                <UserRound size={17} />
                                User Login
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMode("admin");
                                    setError("");
                                }}
                                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition-all duration-300 ${loginMode === "admin"
                                        ? "bg-white text-[#59349A] shadow-sm"
                                        : "text-[#77718B] hover:text-[#401047]"
                                    }`}
                            >
                                <ShieldCheck size={17} />
                                Admin Login
                            </button>
                        </div>

                        {/* Login Form */}
                        <motion.form
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            onSubmit={handleLogin}
                            className="space-y-6"
                        >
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
                                        <Mail size={20} />
                                    </motion.div>

                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="w-full bg-transparent py-4 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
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
                                        <LockKeyhole size={20} />
                                    </motion.div>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        className="w-full bg-transparent py-4 text-sm text-[#401047] outline-none placeholder:text-[#A69AAF]"
                                    />

                                    <motion.button
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="rounded-lg p-1.5 text-[#77718B] transition hover:bg-[#F3EAFB] hover:text-[#59349A]"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </motion.button>
                                </div>
                            </motion.div>

                            {/* Error */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="rounded-xl border border-red-200 border-l-4 border-l-red-400 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
                                >
                                    {error}
                                </motion.div>
                            )}

                            {/* Login Button */}
                            <motion.button
                                whileHover={{
                                    scale: 1.035,
                                    y: -4,
                                    boxShadow: "0px 12px 25px rgba(89,52,154,0.25)",
                                }}
                                whileTap={{
                                    scale: 0.96,
                                    y: 0,
                                }}
                                type="submit"
                                disabled={loading || googleLoading}
                                className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#59349A] to-[#401047] py-4 font-bold text-white shadow-lg shadow-[#59349A]/25 transition-all hover:from-[#6B41B5] hover:to-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-full" />

                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        Signing In...
                                    </>
                                ) : (
                                    <>
                                        {loginMode === "admin" ? "Sign In as Admin" : "Sign In"}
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

                        {/* Google Login */}
                        {loginMode === "user" && (
                            <div className="mt-6">
                                <div className="relative mb-5 flex items-center">
                                    <div className="flex-1 border-t border-[#E8CFF0]" />
                                    <span className="px-4 text-xs font-medium text-[#A69AAF]">
                                        OR CONTINUE WITH
                                    </span>
                                    <div className="flex-1 border-t border-[#E8CFF0]" />
                                </div>

                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    type="button"
                                    onClick={handleGoogleLogin}
                                    disabled={googleLoading || loading}
                                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E8CFF0] bg-white py-3.5 text-sm font-bold text-[#401047] shadow-sm transition hover:border-[#8F51EA] hover:bg-[#FDF5F3] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {googleLoading ? (
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#59349A]/30 border-t-[#59349A]" />
                                    ) : (
                                        <span className="text-xl font-extrabold text-[#4285F4]">
                                            G
                                        </span>
                                    )}

                                    {googleLoading
                                        ? "Connecting to Google..."
                                        : "Continue with Google"}
                                </motion.button>
                            </div>
                        )}

                        {/* Register Link */}
                        {loginMode === "user" && (
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9, duration: 0.6 }}
                                className="mt-8 border-t border-[#E8CFF0] pt-6 text-center text-sm text-[#77718B]"
                            >
                                Don&apos;t have an account?{" "}
                                <Link
                                    href={
                                        callbackURL
                                            ? `/register?callbackURL=${encodeURIComponent(callbackURL)}`
                                            : "/register"
                                    }
                                    className="font-bold text-[#59349A] underline-offset-4 transition hover:text-[#BE3984] hover:underline"
                                >
                                    Create Account
                                </Link>
                            </motion.div>
                        )}

                        <p className="mt-5 text-center text-xs text-[#A69AAF]">
                            {loginMode === "admin"
                                ? "Restricted access for authorized administrators."
                                : "Secure access to your PixelMart account."}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default LoginPage;