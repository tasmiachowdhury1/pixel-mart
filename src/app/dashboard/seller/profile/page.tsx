"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    UserRound,
    Store,
    Mail,
    Image as ImageIcon,
    Save,
    Loader2,
    RefreshCw,
    ShieldCheck,
    CheckCircle2,
    Camera,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface SellerProfile {
    name: string;
    email: string;
    image: string;
    role: string;
    storeName: string;
    storeDescription: string;
}

const emptyProfile: SellerProfile = {
    name: "",
    email: "",
    image: "",
    role: "seller",
    storeName: "",
    storeDescription: "",
};

export default function SellerProfilePage() {
    const [profile, setProfile] = useState<SellerProfile>(emptyProfile);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/sellers/profile`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load seller profile."
                );
            }

            setProfile(result.data);
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const handleChange = (
        field: keyof SellerProfile,
        value: string
    ) => {
        setProfile((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (
            profile.name.trim().length < 2 ||
            profile.name.trim().length > 60
        ) {
            toast.error("Name must be between 2 and 60 characters.");
            return;
        }

        if (!profile.image.trim()) {
            toast.error("Please provide a profile image URL.");
            return;
        }

        try {
            new URL(profile.image.trim());
        } catch {
            toast.error("Please provide a valid profile image URL.");
            return;
        }

        if (
            profile.storeName.trim().length < 3 ||
            profile.storeName.trim().length > 60
        ) {
            toast.error("Store name must be between 3 and 60 characters.");
            return;
        }

        if (
            profile.storeDescription.trim().length < 20 ||
            profile.storeDescription.trim().length > 1000
        ) {
            toast.error(
                "Store description must be between 20 and 1000 characters."
            );
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(
                `${API_URL}/api/sellers/profile`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: profile.name.trim(),
                        image: profile.image.trim(),
                        storeName: profile.storeName.trim(),
                        storeDescription:
                            profile.storeDescription.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to update profile."
                );
            }

            setProfile(result.data);
            toast.success("Seller profile updated successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#E8CFF0] bg-[#FFFCFF] px-4 py-3 text-sm text-[#401047] outline-none transition placeholder:text-[#AAA1B1] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/10";

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#FDF5F3]">
                <div className="text-center">
                    <Loader2
                        size={36}
                        className="mx-auto animate-spin text-[#59349A]"
                    />
                    <p className="mt-4 text-sm font-medium text-[#77718B]">
                        Loading your seller profile...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#FDF5F3] px-4">
                <div className="w-full max-w-md rounded-3xl border border-[#E8CFF0] bg-white p-8 text-center shadow-sm">
                    <UserRound
                        size={36}
                        className="mx-auto text-[#59349A]"
                    />
                    <h2 className="mt-4 text-xl font-bold text-[#401047]">
                        Unable to load profile
                    </h2>
                    <p className="mt-2 text-sm text-[#77718B]">
                        {error}
                    </p>
                    <button
                        onClick={fetchProfile}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#59349A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#48277F]"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard/seller"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#77718B] transition hover:text-[#59349A]"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#59349A]">
                            <UserRound size={17} />
                            Account Settings
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl">
                            Seller Profile
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B] sm:text-base">
                            Manage your personal information and store details.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSave}>
                    <div className="grid gap-7 lg:grid-cols-[300px_1fr]">

                        {/* Profile Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="h-fit rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                        >
                            <div className="text-center">
                                <div className="relative mx-auto h-28 w-28">
                                    {profile.image ? (
                                        <img
                                            src={profile.image}
                                            alt={profile.name || "Seller"}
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
                                    {profile.name || "Seller Name"}
                                </h2>

                                <p className="mt-1 break-all text-sm text-[#77718B]">
                                    {profile.email}
                                </p>

                                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EDF7F0] px-3 py-1.5 text-xs font-bold text-[#39875A]">
                                    <CheckCircle2 size={14} />
                                    Verified Seller Account
                                </div>
                            </div>

                            <div className="mt-7 border-t border-[#F0EAF3] pt-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#59349A]">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#401047]">
                                            Account Role
                                        </p>
                                        <p className="text-xs capitalize text-[#77718B]">
                                            {profile.role}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#59349A]">
                                        <Store size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-[#401047]">
                                            Store
                                        </p>
                                        <p className="truncate text-xs text-[#77718B]">
                                            {profile.storeName || "Your Store"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Main Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.08 }}
                            className="rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm sm:p-8"
                        >
                            {/* Personal Information */}
                            <div className="mb-8">
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-[#401047]">
                                        Personal Information
                                    </h2>
                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Update your account details.
                                    </p>
                                </div>

                                <div className="space-y-5">
                                    <div>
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
                                    </div>

                                    <div>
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
                                                className={`${inputClass} cursor-not-allowed bg-[#F7F4F8] pl-11`}
                                            />
                                        </div>
                                        <p className="mt-2 text-xs text-[#9990A3]">
                                            Your registered email address cannot be changed here.
                                        </p>
                                    </div>

                                    <div>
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
                                                required
                                            />
                                        </div>
                                        <p className="mt-2 text-xs text-[#9990A3]">
                                            Paste a public image URL to update your profile photo.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Store Information */}
                            <div className="border-t border-[#F0EAF3] pt-8">
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-[#401047]">
                                        Store Information
                                    </h2>
                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Tell customers more about your creative store.
                                    </p>
                                </div>

                                <div className="space-y-5">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                            Store Name
                                        </label>
                                        <div className="relative">
                                            <Store
                                                size={17}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8FA5]"
                                            />
                                            <input
                                                type="text"
                                                value={profile.storeName}
                                                onChange={(event) =>
                                                    handleChange(
                                                        "storeName",
                                                        event.target.value
                                                    )
                                                }
                                                minLength={3}
                                                maxLength={60}
                                                placeholder="Enter your store name"
                                                className={`${inputClass} pl-11`}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                            Store Description
                                        </label>
                                        <textarea
                                            value={profile.storeDescription}
                                            onChange={(event) =>
                                                handleChange(
                                                    "storeDescription",
                                                    event.target.value
                                                )
                                            }
                                            minLength={20}
                                            maxLength={1000}
                                            rows={6}
                                            placeholder="Describe your store, products, and what makes your work unique..."
                                            className={`${inputClass} resize-y`}
                                            required
                                        />
                                        <div className="mt-2 flex justify-between text-xs text-[#9990A3]">
                                            <span>
                                                Minimum 20 characters
                                            </span>
                                            <span>
                                                {profile.storeDescription.length}/1000
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Save Button */}
                            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#F0EAF3] pt-6 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={fetchProfile}
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F8F0FC] disabled:opacity-60"
                                >
                                    <RefreshCw size={16} />
                                    Reset Changes
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#48277F] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? (
                                        <>
                                            <Loader2
                                                size={17}
                                                className="animate-spin"
                                            />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={17} />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </form>
            </div>
        </div>
    );
}