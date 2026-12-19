"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    UserRound,
    Mail,
    ImagePlus,
    Save,
    Camera,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const BuyerProfilePage = () => {
    const { data: session, isPending } = authClient.useSession();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (session?.user) {
            setName(session.user.name || "");
            setEmail(session.user.email || "");
            setImage(session.user.image || "");
        }
    }, [session]);

    const handleUpdateProfile = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Please enter your name.");
            return;
        }

        try {
            setSaving(true);

            const { error } = await authClient.updateUser({
                name: name.trim(),
                image: image.trim() || null,
            });

            if (error) {
                toast.error(error.message || "Profile update failed.");
                return;
            }

            toast.success("Profile updated successfully!");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (isPending) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#FDF5F3]">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#E8CFF0] border-t-[#59349A]" />
            </main>
        );
    }

    if (!session?.user) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDF5F3] px-5 text-center">
                <UserRound size={48} className="mb-4 text-[#59349A]" />
                <h1 className="text-2xl font-bold text-[#401047]">
                    Login Required
                </h1>
                <p className="mt-2 text-[#77718B]">
                    Please log in to access your profile.
                </p>
                <Link
                    href="/login"
                    className="mt-6 rounded-xl bg-[#401047] px-7 py-3 font-semibold text-white hover:bg-[#59349A]"
                >
                    Go to Login
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#FDF5F3] px-5 py-12 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-5xl">

                {/* Back Navigation */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link
                        href="/dashboard/buyer"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#59349A] transition hover:gap-3"
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </Link>
                </motion.div>

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-9"
                >
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                        <UserRound size={18} />
                        Account Settings
                    </div>

                    <h1 className="text-3xl font-extrabold text-[#401047] sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-3 text-[#77718B]">
                        Manage your personal information and account details.
                    </p>
                </motion.div>

                {/* Profile Card */}
                <motion.section
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white shadow-sm"
                >
                    {/* Profile Banner */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-[#401047] to-[#59349A] px-7 py-9 sm:px-10">
                        <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10" />
                        <div className="absolute -bottom-28 right-32 h-56 w-56 rounded-full border border-white/10" />

                        <div className="relative flex items-center gap-5">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/30 bg-white/15 text-white">
                                {image ? (
                                    <img
                                        src={image}
                                        alt={name || "Profile"}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={38} />
                                )}
                            </div>

                            <div className="text-white">
                                <p className="mb-1 flex items-center gap-2 text-sm text-white/70">
                                    <Sparkles size={15} className="text-[#D9A94A]" />
                                    Your PixelMart Profile
                                </p>

                                <h2 className="text-2xl font-bold">
                                    {name || "Your Name"}
                                </h2>

                                <p className="mt-1 text-sm text-white/70">
                                    {email}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Form */}
                    <div className="p-7 sm:p-10">
                        <div className="mb-7">
                            <h3 className="text-xl font-bold text-[#401047]">
                                Personal Information
                            </h3>
                            <p className="mt-2 text-sm text-[#77718B]">
                                Update the information associated with your account.
                            </p>
                        </div>

                        <form
                            onSubmit={handleUpdateProfile}
                            className="space-y-6"
                        >
                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Full Name
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition focus-within:border-[#8F51EA] focus-within:ring-2 focus-within:ring-[#8F51EA]/10">
                                    <UserRound
                                        size={19}
                                        className="text-[#59349A]"
                                    />

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none"
                                        placeholder="Your full name"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Email Address
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#F8F5F8] px-4 py-3.5">
                                    <Mail
                                        size={19}
                                        className="text-[#59349A]"
                                    />

                                    <input
                                        type="email"
                                        value={email}
                                        disabled
                                        className="w-full bg-transparent text-sm text-[#77718B] outline-none"
                                    />

                                    <ShieldCheck
                                        size={18}
                                        className="shrink-0 text-[#59349A]"
                                    />
                                </div>

                                <p className="mt-2 text-xs text-[#A69AAF]">
                                    Your registered email address cannot be changed here.
                                </p>
                            </div>

                            {/* Profile Image URL */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Profile Photo URL
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 transition focus-within:border-[#8F51EA] focus-within:ring-2 focus-within:ring-[#8F51EA]/10">
                                    <ImagePlus
                                        size={19}
                                        className="text-[#59349A]"
                                    />

                                    <input
                                        type="url"
                                        value={image}
                                        onChange={(e) =>
                                            setImage(e.target.value)
                                        }
                                        className="w-full bg-transparent py-3.5 text-sm text-[#401047] outline-none"
                                        placeholder="https://example.com/photo.jpg"
                                    />
                                </div>

                                <p className="mt-2 text-xs text-[#A69AAF]">
                                    Paste an image URL to update your profile photo.
                                </p>
                            </div>

                            {/* Image Preview */}
                            {image.trim() && (
                                <div className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-5">
                                    <p className="mb-3 text-sm font-semibold text-[#401047]">
                                        Profile Photo Preview
                                    </p>

                                    <img
                                        src={image}
                                        alt="Profile preview"
                                        className="h-24 w-24 rounded-2xl border-2 border-white object-cover shadow-md"
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>
                            )}

                            {/* Save Button */}
                            <div className="flex flex-col gap-3 border-t border-[#E8CFF0] pt-6 sm:flex-row">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? (
                                        <>
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                            Saving Changes...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            Save Changes
                                        </>
                                    )}
                                </button>

                                <Link
                                    href="/dashboard/buyer"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] px-7 py-3.5 font-semibold text-[#59349A] transition hover:bg-[#F3EAFB]"
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </motion.section>

                {/* Account Information */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-7 flex items-start gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-5"
                >
                    <ShieldCheck
                        size={22}
                        className="mt-0.5 shrink-0 text-[#59349A]"
                    />

                    <div>
                        <h3 className="font-bold text-[#401047]">
                            Your account is protected
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#77718B]">
                            Your profile information is managed through
                            PixelMart's secure authentication system.
                        </p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
};

export default BuyerProfilePage;