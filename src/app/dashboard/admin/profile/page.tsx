"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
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
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
    DashboardShell,
    DashboardHeader,
    RoleBadge,
    LoadingBlock,
} from "@/components/dashboard";
import { defer } from "@/lib/defer";

interface AdminProfile {
    name: string;
    email: string;
    image: string;
}

const emptyProfile: AdminProfile = {
    name: "",
    email: "",
    image: "",
};

export default function AdminProfilePage() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const [profile, setProfile] = useState<AdminProfile>(emptyProfile);
    const [saving, setSaving] = useState(false);

    const userRole = session?.user
        ? (session.user as typeof session.user & { role?: string }).role
        : undefined;

    useEffect(
        () =>
            defer(() => {
                if (session?.user) {
                    setProfile({
                        name: session.user.name || "",
                        email: session.user.email || "",
                        image: session.user.image || "",
                    });
                }
            }),
        [session]
    );

    useEffect(() => {
        if (!isPending && session?.user && userRole !== "admin") {
            toast.error("Admin access required.");
            router.replace("/dashboard");
        }
    }, [isPending, session, userRole, router]);

    const handleChange = (
        field: keyof AdminProfile,
        value: string
    ) => {
        setProfile((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleReset = () => {
        if (!session?.user) return;

        setProfile({
            name: session.user.name || "",
            email: session.user.email || "",
            image: session.user.image || "",
        });
    };

    const handleSave = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (userRole !== "admin") {
            toast.error("You are not authorized to update this profile.");
            return;
        }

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

            toast.success("Admin profile updated successfully!");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none transition placeholder:text-[#C4B3C8] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/30";

    if (isPending) {
        return (
            <DashboardShell maxWidth="max-w-5xl">
                <LoadingBlock label="Loading your admin profile..." />
            </DashboardShell>
        );
    }

    if (!session?.user) {
        return (
            <DashboardShell maxWidth="max-w-5xl">
                <div className="mx-auto mt-10 w-full max-w-md rounded-3xl border border-[#E8CFF0] bg-white p-8 text-center shadow-sm">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EAFB] text-[#59349A]">
                        <UserRound size={26} />
                    </span>

                    <h2 className="mt-4 text-xl font-bold text-[#401047]">
                        Login Required
                    </h2>
                    <p className="mt-2 text-sm text-[#77718B]">
                        Please log in to access your profile.
                    </p>
                    <Link
                        href="/login"
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#401047] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-12px_rgba(64,16,71,0.8)] transition hover:bg-[#59349A]"
                    >
                        Go to Login
                    </Link>
                </div>
            </DashboardShell>
        );
    }

    if (userRole !== "admin") {
        return (
            <DashboardShell maxWidth="max-w-5xl">
                <LoadingBlock label="Checking your access…" />
            </DashboardShell>
        );
    }

    return (
        <DashboardShell maxWidth="max-w-5xl">
            <DashboardHeader
                eyebrow="Account Settings"
                title="Admin Profile"
                description="Manage your administrator information and account details."
                icon={ShieldCheck}
                backHref="/dashboard/admin"
                backLabel="Back to Dashboard"
                badge={
                    <RoleBadge
                        label="Administrator"
                        sublabel="Active account"
                        icon={ShieldCheck}
                    />
                }
            />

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
                                            alt={profile.name || "Admin"}
                                            className="h-28 w-28 rounded-full border-4 border-[#F3ECFA] object-cover"
                                            onError={(event) => {
                                                event.currentTarget.style.display = "none";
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
                                    {profile.name || "Admin Name"}
                                </h2>

                                <p className="mt-1 break-all text-sm text-[#77718B]">
                                    {profile.email}
                                </p>

                                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EDF7F0] px-3 py-1.5 text-xs font-bold text-[#39875A]">
                                    <CheckCircle2 size={14} />
                                    Verified Admin Account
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
                                            Administrator
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#59349A]">
                                        <CheckCircle2 size={20} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-[#401047]">
                                            Account Status
                                        </p>
                                        <p className="text-xs text-[#77718B]">
                                            Active Account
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
                            <div className="mb-8">
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-[#401047]">
                                        Personal Information
                                    </h2>
                                    <p className="mt-1 text-sm text-[#77718B]">
                                        Update your administrator account details.
                                    </p>
                                </div>

                                <div className="space-y-5">

                                    {/* Full Name */}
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

                                    {/* Email */}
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

                                            <ShieldCheck
                                                size={17}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#59349A]"
                                            />
                                        </div>

                                        <p className="mt-2 text-xs text-[#9990A3]">
                                            Your registered email address cannot be changed here.
                                        </p>
                                    </div>

                                    {/* Profile Image */}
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
                                            />
                                        </div>

                                        <p className="mt-2 text-xs text-[#9990A3]">
                                            Paste a public image URL to update your profile photo.
                                        </p>
                                    </div>

                                    {/* Image Preview */}
                                    {profile.image.trim() && (
                                        <div className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-5">
                                            <p className="mb-3 text-sm font-semibold text-[#401047]">
                                                Profile Photo Preview
                                            </p>

                                            <img
                                                src={profile.image}
                                                alt="Profile preview"
                                                className="h-24 w-24 rounded-2xl border-2 border-white object-cover shadow-md"
                                                onError={(event) => {
                                                    event.currentTarget.style.display = "none";
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Save Buttons */}
                            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#F0EAF3] pt-6 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:border-[#8F51EA] hover:shadow-md disabled:opacity-60"
                                >
                                    <RefreshCw size={16} />
                                    Reset Changes
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-12px_rgba(64,16,71,0.8)] transition hover:-translate-y-0.5 hover:bg-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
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
        </DashboardShell>
    );
}