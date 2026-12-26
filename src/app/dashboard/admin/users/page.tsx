"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Search,
    Users,
    ShieldCheck,
    Store,
    UserRound,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Mail,
    CalendarDays,
    UserCog,
    X,
    Ban,
    Unlock,
} from "lucide-react";
import toast from "react-hot-toast";

interface AdminUser {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: "admin" | "seller" | "buyer";
    accountStatus?: "active" | "blocked";
    createdAt?: string;
    emailVerified?: boolean;
    sellerApplication?: {
        storeName?: string;
        status?: string;
    };
}

interface Pagination {
    totalUsers: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
}

type RoleFilter = "all" | "admin" | "seller" | "buyer";

const roleStyles = {
    admin: {
        label: "Admin",
        icon: ShieldCheck,
        className: "bg-purple-100 text-purple-700 border-purple-200",
    },
    seller: {
        label: "Seller",
        icon: Store,
        className: "bg-amber-100 text-amber-700 border-amber-200",
    },
    buyer: {
        label: "Buyer",
        icon: UserRound,
        className: "bg-blue-100 text-blue-700 border-blue-200",
    },
};

// Accounts created before `role` had a default can arrive with no role at
// all. Indexing roleStyles with `undefined` yields `undefined`, and reading
// `.icon` off it throws mid-render — inside `users.map`, which would take
// down the whole admin users page.
const FALLBACK_ROLE_STYLE = {
    label: "User",
    icon: UserRound,
    className: "bg-gray-100 text-gray-700 border-gray-200",
};

const getRoleStyle = (role: string | null | undefined) =>
    roleStyles[role as keyof typeof roleStyles] ?? FALLBACK_ROLE_STYLE;

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<Pagination>({
        totalUsers: 0,
        currentPage: 1,
        totalPages: 1,
        pageSize: 10,
    });

    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    const [newRole, setNewRole] = useState<"buyer" | "seller">("buyer");
    const [updatingRole, setUpdatingRole] = useState(false);
    const [blockingId, setBlockingId] = useState<string | null>(null);

    const fetchUsers = useCallback(async (showRefresh = false) => {
        try {
            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const params = new URLSearchParams({
                search,
                role: roleFilter,
                page: String(page),
                limit: "10",
            });

            const response = await fetch(
                `/api/backend/admin/users?${params.toString()}`,
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to fetch users.");
            }

            // Array.isArray rather than `|| []` — a truthy non-array would
            // reach `users.map(...)` and throw during render.
            setUsers(Array.isArray(result.data) ? result.data : []);

            // Defaults first so a missing/partial `pagination` cannot leave
            // `undefined` in fields rendered unconditionally below.
            setPagination({
                totalUsers: 0,
                currentPage: 1,
                totalPages: 1,
                pageSize: 10,
                ...result.pagination,
            });
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Something went wrong.";

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [search, roleFilter, page]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 300);

        return () => clearTimeout(timer);
    }, [fetchUsers]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleRoleFilter = (value: RoleFilter) => {
        setRoleFilter(value);
        setPage(1);
    };

    const openRoleModal = (user: AdminUser) => {
        setSelectedUser(user);
        setNewRole("buyer");
    };

    const handleRoleUpdate = async () => {
        if (!selectedUser) return;

        if (newRole !== "buyer") {
            toast.error("Seller promotion requires an approved application.");
            return;
        }

        try {
            setUpdatingRole(true);

            const response = await fetch(
                `/api/backend/admin/users/${encodeURIComponent(selectedUser._id)}/role`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ role: newRole }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to update user role.");
            }

            toast.success(result.message || "User role updated successfully.");

            setSelectedUser(null);
            fetchUsers(true);
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to update role."
            );
        } finally {
            setUpdatingRole(false);
        }
    };

    const handleToggleBlock = async (user: AdminUser) => {
        const blocking = user.accountStatus !== "blocked";
        const action = blocking ? "block" : "unblock";

        const confirmed = window.confirm(
            blocking
                ? `Block ${user.name || user.email}? They will lose access to every signed-in action until unblocked.`
                : `Unblock ${user.name || user.email}? They will regain access immediately.`
        );

        if (!confirmed) return;

        try {
            setBlockingId(user._id);

            const response = await fetch(
                `/api/backend/admin/users/${encodeURIComponent(user._id)}/${action}`,
                {
                    method: "PATCH",
                    credentials: "include",
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || `Failed to ${action} the user.`
                );
            }

            toast.success(
                result.message ||
                `User ${action === "block" ? "blocked" : "unblocked"} successfully.`
            );

            fetchUsers(true);
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to update account status."
            );
        } finally {
            setBlockingId(null);
        }
    };

    const formatDate = (date?: string) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const roleCounts = {
        admin: users.filter((user) => user.role === "admin").length,
        seller: users.filter((user) => user.role === "seller").length,
        buyer: users.filter((user) => user.role === "buyer").length,
    };

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-7">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href="/dashboard/admin"
                            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#77718B] transition hover:text-[#59349A]"
                        >
                            <ArrowLeft size={17} />
                            Back to Dashboard
                        </Link>

                        <h1 className="text-2xl font-bold text-[#401047] sm:text-3xl">
                            User Management
                        </h1>

                        <p className="mt-2 text-sm text-[#77718B]">
                            View and manage PixelMart registered accounts.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => fetchUsers(true)}
                        disabled={refreshing || loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-purple-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#77718B]">
                                    Total Users
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#401047]">
                                    {pagination.totalUsers}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-purple-100 p-3 text-[#59349A]">
                                <Users size={23} />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#77718B]">
                                    Sellers
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#401047]">
                                    {roleCounts.seller}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                                <Store size={23} />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#77718B]">
                                    Buyers
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#401047]">
                                    {roleCounts.buyer}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                                <UserRound size={23} />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Search and Filters */}
                <div className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="relative w-full lg:max-w-md">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77718B]"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                placeholder="Search by name or email..."
                                className="w-full rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] py-3 pl-11 pr-4 text-sm text-[#401047] outline-none transition placeholder:text-[#A69AAF] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/15"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {(
                                [
                                    ["all", "All Users"],
                                    ["admin", "Admins"],
                                    ["seller", "Sellers"],
                                    ["buyer", "Buyers"],
                                ] as [RoleFilter, string][]
                            ).map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => handleRoleFilter(value)}
                                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${roleFilter === value
                                        ? "bg-[#59349A] text-white shadow-sm"
                                        : "border border-[#E8CFF0] bg-white text-[#77718B] hover:bg-purple-50 hover:text-[#59349A]"
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* User Table */}
                <div className="overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#F0E5F2] px-5 py-4">
                        <div>
                            <h2 className="font-bold text-[#401047]">
                                Registered Users
                            </h2>
                            <p className="mt-1 text-xs text-[#77718B]">
                                Showing {users.length} of {pagination.totalUsers} users
                            </p>
                        </div>

                        <UserCog size={21} className="text-[#59349A]" />
                    </div>

                    {loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <Loader2 className="animate-spin text-[#59349A]" size={32} />
                        </div>
                    ) : error ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                            <p className="font-semibold text-red-600">{error}</p>
                            <button
                                type="button"
                                onClick={() => fetchUsers()}
                                className="mt-4 rounded-xl bg-[#59349A] px-5 py-2.5 text-sm font-semibold text-white"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : users.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                            <Users size={38} className="text-[#B9A9C2]" />
                            <h3 className="mt-4 font-bold text-[#401047]">
                                No users found
                            </h3>
                            <p className="mt-1 text-sm text-[#77718B]">
                                Try changing your search or filter.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left">
                                    <thead className="bg-[#FAF6FB] text-xs uppercase tracking-wider text-[#77718B]">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">User</th>
                                            <th className="px-6 py-4 font-semibold">Role</th>
                                            <th className="px-6 py-4 font-semibold">Joined</th>
                                            <th className="px-6 py-4 font-semibold">Account</th>
                                            <th className="px-6 py-4 text-right font-semibold">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#F0E5F2]">
                                        {users.map((user) => {
                                            const role = getRoleStyle(
                                                user.role
                                            );
                                            const RoleIcon = role.icon;

                                            return (
                                                <tr key={user._id} className="transition hover:bg-[#FDF9FD]">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-purple-100">
                                                                {user.image ? (
                                                                    <Image
                                                                        src={user.image}
                                                                        alt={user.name || "User"}
                                                                        fill
                                                                        unoptimized
                                                                        className="object-cover"
                                                                    />
                                                                ) : (
                                                                    <div className="flex h-full w-full items-center justify-center text-[#59349A]">
                                                                        <UserRound size={20} />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="min-w-0">
                                                                <p className="truncate font-semibold text-[#401047]">
                                                                    {user.name || "Unnamed User"}
                                                                </p>
                                                                <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-[#77718B]">
                                                                    <Mail size={12} />
                                                                    {user.email}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${role.className}`}>
                                                            <RoleIcon size={13} />
                                                            {role.label}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-sm text-[#77718B]">
                                                        <span className="inline-flex items-center gap-1.5">
                                                            <CalendarDays size={14} />
                                                            {formatDate(user.createdAt)}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${user.emailVerified
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-gray-100 text-gray-600"
                                                                }`}>
                                                                {user.emailVerified ? "Verified" : "Registered"}
                                                            </span>

                                                            <span
                                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${user.accountStatus === "blocked"
                                                                    ? "bg-red-100 text-red-700"
                                                                    : "bg-emerald-50 text-emerald-700"
                                                                    }`}
                                                            >
                                                                {user.accountStatus === "blocked"
                                                                    ? "Blocked"
                                                                    : "Active"}
                                                            </span>
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => openRoleModal(user)}
                                                                className="inline-flex items-center gap-2 rounded-lg border border-[#E8CFF0] px-3 py-2 text-xs font-semibold text-[#59349A] transition hover:bg-purple-50"
                                                                title={
                                                                    user.role === "admin"
                                                                        ? "Admin accounts are protected"
                                                                        : user.role === "seller"
                                                                            ? "Seller roles are managed through applications"
                                                                            : "Manage buyer role"
                                                                }
                                                            >
                                                                <UserCog size={14} />
                                                                Manage
                                                            </button>

                                                            {user.role !== "admin" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleToggleBlock(user)}
                                                                    disabled={blockingId === user._id}
                                                                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${user.accountStatus === "blocked"
                                                                        ? "border-[#C4E4D2] bg-[#E8F5EE] text-[#27866A] hover:bg-[#D7EDE3]"
                                                                        : "border-[#F2C9CD] bg-[#FCEBEC] text-[#C34F5A] hover:bg-[#F8DDE0]"
                                                                        }`}
                                                                    title={
                                                                        user.accountStatus === "blocked"
                                                                            ? "Restore account access"
                                                                            : "Block this account"
                                                                    }
                                                                >
                                                                    {blockingId === user._id ? (
                                                                        <Loader2 size={14} className="animate-spin" />
                                                                    ) : user.accountStatus === "blocked" ? (
                                                                        <Unlock size={14} />
                                                                    ) : (
                                                                        <Ban size={14} />
                                                                    )}
                                                                    {user.accountStatus === "blocked"
                                                                        ? "Unblock"
                                                                        : "Block"}
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile User Cards */}
                            <div className="divide-y divide-[#F0E5F2] md:hidden">
                                {users.map((user) => {
                                    const role = getRoleStyle(user.role);
                                    const RoleIcon = role.icon;

                                    return (
                                        <div key={user._id} className="space-y-4 p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-purple-100">
                                                    {user.image ? (
                                                        <Image
                                                            src={user.image}
                                                            alt={user.name || "User"}
                                                            fill
                                                            unoptimized
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center text-[#59349A]">
                                                            <UserRound size={22} />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <h3 className="truncate font-bold text-[#401047]">
                                                        {user.name || "Unnamed User"}
                                                    </h3>
                                                    <p className="truncate text-xs text-[#77718B]">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <div className="space-y-2">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${role.className}`}>
                                                            <RoleIcon size={13} />
                                                            {role.label}
                                                        </span>

                                                        <span
                                                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${user.accountStatus === "blocked"
                                                                ? "bg-red-100 text-red-700"
                                                                : "bg-emerald-50 text-emerald-700"
                                                                }`}
                                                        >
                                                            {user.accountStatus === "blocked"
                                                                ? "Blocked"
                                                                : "Active"}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-[#77718B]">
                                                        Joined {formatDate(user.createdAt)}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openRoleModal(user)}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-[#E8CFF0] px-3 py-2 text-xs font-semibold text-[#59349A] transition hover:bg-purple-50"
                                                    >
                                                        <UserCog size={14} />
                                                        Manage
                                                    </button>

                                                    {user.role !== "admin" && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleBlock(user)}
                                                            disabled={blockingId === user._id}
                                                            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${user.accountStatus === "blocked"
                                                                ? "border-[#C4E4D2] bg-[#E8F5EE] text-[#27866A]"
                                                                : "border-[#F2C9CD] bg-[#FCEBEC] text-[#C34F5A]"
                                                                }`}
                                                        >
                                                            {blockingId === user._id ? (
                                                                <Loader2 size={14} className="animate-spin" />
                                                            ) : user.accountStatus === "blocked" ? (
                                                                <Unlock size={14} />
                                                            ) : (
                                                                <Ban size={14} />
                                                            )}
                                                            {user.accountStatus === "blocked"
                                                                ? "Unblock"
                                                                : "Block"}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Pagination */}
                    {!loading && !error && pagination.totalPages > 1 && (
                        <div className="flex flex-col gap-3 border-t border-[#F0E5F2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-[#77718B]">
                                Page {pagination.currentPage} of {pagination.totalPages}
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={page <= 1}
                                    onClick={() => setPage((current) => current - 1)}
                                    className="rounded-lg border border-[#E8CFF0] p-2 text-[#59349A] transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={18} />
                                </button>

                                <span className="min-w-10 text-center text-sm font-semibold text-[#401047]">
                                    {page}
                                </span>

                                <button
                                    type="button"
                                    disabled={page >= pagination.totalPages}
                                    onClick={() => setPage((current) => current + 1)}
                                    className="rounded-lg border border-[#E8CFF0] p-2 text-[#59349A] transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Role Management Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1025]/50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="w-full max-w-md rounded-2xl border border-[#E8CFF0] bg-white p-6 shadow-2xl"
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="mb-3 inline-flex rounded-xl bg-purple-100 p-3 text-[#59349A]">
                                    <UserCog size={22} />
                                </div>
                                <h2 className="text-xl font-bold text-[#401047]">
                                    Manage User
                                </h2>
                                <p className="mt-1 text-sm text-[#77718B]">
                                    Review this account&apos;s role.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                disabled={updatingRole}
                                className="rounded-lg p-2 text-[#77718B] transition hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mt-5 rounded-xl bg-[#FDF5F3] p-4">
                            <p className="font-semibold text-[#401047]">
                                {selectedUser.name}
                            </p>
                            <p className="mt-1 text-sm text-[#77718B]">
                                {selectedUser.email}
                            </p>
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                Current Role
                            </label>

                            <div className="rounded-xl border border-[#E8CFF0] bg-gray-50 px-4 py-3 text-sm font-semibold capitalize text-[#59349A]">
                                {selectedUser.role}
                            </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                            <p className="text-sm font-semibold text-amber-800">
                                Role management restriction
                            </p>
                            <p className="mt-1 text-xs leading-5 text-amber-700">
                                Seller accounts can only be created through an approved seller application. Admin accounts are protected from role changes.
                            </p>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                disabled={updatingRole}
                                className="flex-1 rounded-xl border border-[#E8CFF0] px-4 py-3 text-sm font-semibold text-[#77718B] transition hover:bg-gray-50"
                            >
                                Close
                            </button>

                            <button
                                type="button"
                                onClick={handleRoleUpdate}
                                disabled={updatingRole || newRole !== "buyer"}
                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#48277F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {updatingRole ? (
                                    <>
                                        <Loader2 size={17} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Changes"
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}