
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    UserRound,
    Mail,
    Image as ImageIcon,
    Save,
    Loader2,
    RefreshCw,
    ShieldCheck,
    CheckCircle2,
    Camera,
    Sparkles,
    ShoppingBag,
    Download,
    Heart,
    Star,
    CircleUserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
    DashboardShell,
    DashboardHeader,
    LoadingBlock,
    EmptyState,
} from "@/components/dashboard";

interface BuyerProfile {
    name: string;
    email: string;
    image: string;
    role: string;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut" as const,
        },
    },
};

export default function BuyerProfilePage() {
    const { data: session, isPending } = authClient.useSession();

    if (isPending) {
        return (
            <DashboardShell maxWidth="max-w-5xl">
                <LoadingBlock label="Loading your profile..." />
            </DashboardShell>
        );
    }

    if (!session?.user) {
        return (
            <DashboardShell maxWidth="max-w-5xl">
                <EmptyState
                    icon={UserRound}
                    title="Login Required"
                    description="Please log in to access your profile."
                    action={
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 font-semibold text-white shadow transition hover:bg-[#59349A]"
                        >
                            Go to Login
                        </Link>
                    }
                />
            </DashboardShell>
        );
    }

    return (
        <BuyerProfileForm
            key={session.user.id}
            initialProfile={{
                name: session.user.name || "",
                email: session.user.email || "",
                image: session.user.image || "",
                role: "buyer",
            }}
        />
    );
}

function BuyerProfileForm({
    initialProfile,
}: {
    initialProfile: BuyerProfile;
}) {
    const [profile, setProfile] = useState<BuyerProfile>(initialProfile);
    const [saving, setSaving] = useState(false);

    const handleChange = (
        field: keyof BuyerProfile,
        value: string
    ) => {
        setProfile((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleReset = () => {
        setProfile(initialProfile);
        toast.success("Profile changes have been reset.");
    };

    const handleSave = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (
            profile.name.trim().length < 2 ||
            profile.name.trim().length > 60
        ) {
            toast.error("Name must be between 2 and 60 characters.");
            return;
        }

        if (profile.image.trim()) {
            try {
                const imageUrl = new URL(profile.image.trim());

                if (!["http:", "https:"].includes(imageUrl.protocol)) {
                    throw new Error("Invalid URL");
                }
            } catch {
                toast.error("Please provide a valid profile image URL.");
                return;
            }
        }

        try {
            setSaving(true);

            const { error } = await authClient.updateUser({
                name: profile.name.trim(),
                image: profile.image.trim() || null,
            });

            if (error) {
                toast.error(error.message || "Failed to update profile.");
                return;
            }

            toast.success("Buyer profile updated successfully!");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none transition-all duration-300 placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30 hover:border-[#C5A8DD]";

    return (
        <DashboardShell maxWidth="max-w-5xl">
            {/* Animated Background Decorations */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

                <motion.div
                    animate={{
                        y: [0, -25, 0],
                        x: [0, 15, 0],
                        rotate: [0, 12, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute left-[5%] top-[18%] text-[#8F51EA]/20"
                >
                    <Sparkles size={42} strokeWidth={1.3} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -15, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute right-[8%] top-[15%] text-[#D9A94A]/30"
                >
                    <ShoppingBag size={38} strokeWidth={1.3} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, -18, 0],
                        x: [0, -10, 0],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-[20%] left-[8%] text-[#59349A]/15"
                >
                    <Heart size={46} strokeWidth={1.2} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, 22, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 16,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute bottom-[15%] right-[7%] text-[#8F51EA]/20"
                >
                    <Star size={35} strokeWidth={1.4} />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0],
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute left-[48%] top-[10%] text-[#D9A94A]/25"
                >
                    <Download size={30} strokeWidth={1.4} />
                </motion.div>

                <motion.div
                    animate={{
                        x: [0, 15, 0],
                        y: [0, -12, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-[38%] right-[18%] text-[#59349A]/15"
                >
                    <CircleUserRound size={40} strokeWidth={1.3} />
                </motion.div>

                {/* Soft Gradient Decorations */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 15, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -right-20 top-32 h-64 w-64 rounded-full bg-[#8F51EA]/5 blur-3xl"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-[#D9A94A]/5 blur-3xl"
                />
            </div>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <DashboardHeader
                    eyebrow="Account Settings"
                    icon={UserRound}
                    title="Buyer Profile"
                    description="Manage your personal information and account details."
                    backHref="/dashboard/buyer"
                    backLabel="Back to Dashboard"
                />
            </motion.div>

            <form onSubmit={handleSave}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-7 lg:grid-cols-[300px_1fr]"
                >
                    {/* Profile Sidebar */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        className="relative h-fit overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-[#59349A]/5"
                    >
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="absolute left-0 top-0 h-1 w-full origin-left bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#D9A94A]"
                        />

                        <div className="text-center">
                            <div className="relative mx-auto h-28 w-28">
                                {profile.image ? (
                                    <img
                                        src={profile.image}
                                        alt={profile.name || "Buyer"}
                                        className="h-28 w-28 rounded-full border-4 border-[#F3ECFA] object-cover"
                                        onError={(event) => {
                                            event.currentTarget.style.display =
                                                "none";
                                        }}
                                    />
                                ) : (
                                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#F3ECFA] text-[#59349A]">
                                        <UserRound size={42} />
                                    </div>
                                )}

                                <div className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-[#59349A] text-white">
                                    <Camera size={15} />
                                </div>
                            </div>

                            <h2 className="mt-4 text-xl font-bold text-[#401047]">
                                {profile.name || "Buyer Name"}
                            </h2>

                            <p className="mt-1 break-all text-sm text-[#77718B]">
                                {profile.email}
                            </p>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EDF7F0] px-3 py-1.5 text-xs font-bold text-[#39875A]"
                            >
                                <CheckCircle2 size={14} />
                                Registered Buyer Account
                            </motion.div>
                        </div>

                        <div className="mt-7 border-t border-[#F0EAF3] pt-5">
                            <motion.div
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#FDF5F3]"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#59349A]">
                                    <ShieldCheck size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#401047]">
                                        Account Role
                                    </p>
                                    <p className="text-xs capitalize text-[#77718B]">
                                        Buyer
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 4 }}
                                className="mt-4 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#FDF5F3]"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#59349A]">
                                    <UserRound size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#401047]">
                                        Account Status
                                    </p>
                                    <p className="text-xs text-[#77718B]">
                                        Active Account
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Main Form */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -2 }}
                        className="rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-[#59349A]/5 sm:p-7"
                    >
                        <div className="mb-8">
                            <div className="mb-6">
                                <h2 className="text-xl font-bold text-[#401047]">
                                    Personal Information
                                </h2>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    Update the information associated with your account.
                                </p>
                            </div>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="space-y-5"
                            >
                                {/* Full Name */}
                                <motion.div variants={itemVariants}>
                                    <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <UserRound
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8FA5]"
                                        />

                                        <input
                                            type="text"
                                            value={profile.name}
                                            onChange={(event) =>
                                                handleChange(
                                                    "name",
                                                    event.target.value
                                                )
                                            }
                                            maxLength={60}
                                            placeholder="Enter your full name"
                                            className={`${inputClass} pl-11`}
                                            required
                                        />
                                    </div>
                                </motion.div>

                                {/* Email */}
                                <motion.div variants={itemVariants}>
                                    <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8FA5]"
                                        />

                                        <input
                                            type="email"
                                            value={profile.email}
                                            readOnly
                                            className={`${inputClass} cursor-not-allowed pl-11`}
                                        />

                                        <ShieldCheck
                                            size={17}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#59349A]"
                                        />
                                    </div>

                                    <p className="mt-2 text-xs text-[#9990A3]">
                                        Your registered email address cannot be changed here.
                                    </p>
                                </motion.div>

                                {/* Profile Image */}
                                <motion.div variants={itemVariants}>
                                    <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                        Profile Image URL
                                    </label>

                                    <div className="relative">
                                        <ImageIcon
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8FA5]"
                                        />

                                        <input
                                            type="url"
                                            value={profile.image}
                                            onChange={(event) =>
                                                handleChange(
                                                    "image",
                                                    event.target.value
                                                )
                                            }
                                            placeholder="https://example.com/profile.jpg"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>

                                    <p className="mt-2 text-xs text-[#9990A3]">
                                        Paste a public image URL to update your profile photo.
                                    </p>
                                </motion.div>

                                {/* Image Preview */}
                                <AnimatePresence mode="wait">
                                    {profile.image.trim() && (
                                        <motion.div
                                            key={profile.image}
                                            initial={{
                                                opacity: 0,
                                                height: 0,
                                                y: 10,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                                y: 0,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                height: 0,
                                                y: -10,
                                            }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-5">
                                                <p className="mb-3 text-sm font-semibold text-[#401047]">
                                                    Profile Photo Preview
                                                </p>

                                                <motion.img
                                                    initial={{
                                                        opacity: 0,
                                                        scale: 0.9,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        scale: 1,
                                                    }}
                                                    transition={{
                                                        duration: 0.35,
                                                    }}
                                                    src={profile.image}
                                                    alt="Profile preview"
                                                    className="h-24 w-24 rounded-2xl border-2 border-white object-cover shadow-md"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display =
                                                            "none";
                                                    }}
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>

                        {/* Save Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mt-8 flex flex-col-reverse gap-3 border-t border-[#F0EAF3] pt-6 sm:flex-row sm:justify-end"
                        >
                            <motion.button
                                type="button"
                                onClick={handleReset}
                                disabled={saving}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] disabled:opacity-60"
                            >
                                <RefreshCw size={16} />
                                Reset Changes
                            </motion.button>

                            <motion.button
                                type="submit"
                                disabled={saving}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#59349A] hover:shadow-lg hover:shadow-[#59349A]/20 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <AnimatePresence mode="wait">
                                    {saving ? (
                                        <motion.span
                                            key="saving"
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -5 }}
                                            className="inline-flex items-center gap-2"
                                        >
                                            <Loader2
                                                size={17}
                                                className="animate-spin"
                                            />
                                            Saving...
                                        </motion.span>
                                    ) : (
                                        <motion.span
                                            key="save"
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -5 }}
                                            className="inline-flex items-center gap-2"
                                        >
                                            <Save size={17} />
                                            Save Changes
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </form>
        </DashboardShell>
    );
}
