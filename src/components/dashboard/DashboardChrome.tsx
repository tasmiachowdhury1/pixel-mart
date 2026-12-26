"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
    LayoutDashboard,
    ShoppingBag,
    Star,
    UserRound,
    PlusCircle,
    Package,
    Receipt,
    Wallet,
    Users,
    UserCheck,
    Menu,
    X,
    LogOut,
    ChevronDown,
    type LucideIcon,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

export type DashboardRole = "buyer" | "seller" | "admin";

export interface DashboardNavItem {
    label: string;
    href: string;
    icon: LucideIcon;
}

/**
 * Role-aware dashboard navigation. Append new items here and they show up in
 * both the desktop sidebar and the mobile drawer automatically.
 */
export const navConfig: Record<DashboardRole, DashboardNavItem[]> = {
    buyer: [
        { label: "Overview", href: "/dashboard/buyer", icon: LayoutDashboard },
        {
            label: "My Purchases",
            href: "/dashboard/buyer/purchases",
            icon: ShoppingBag,
        },
        { label: "My Reviews", href: "/dashboard/buyer/reviews", icon: Star },
        { label: "Profile", href: "/dashboard/buyer/profile", icon: UserRound },
    ],
    seller: [
        { label: "Overview", href: "/dashboard/seller", icon: LayoutDashboard },
        {
            label: "Add Product",
            href: "/dashboard/seller/products/add",
            icon: PlusCircle,
        },
        {
            label: "My Products",
            href: "/dashboard/seller/products",
            icon: Package,
        },
        { label: "Sales", href: "/dashboard/seller/sales", icon: Receipt },
        {
            label: "Earnings",
            href: "/dashboard/seller/earnings",
            icon: Wallet,
        },
        { label: "Reviews", href: "/dashboard/seller/reviews", icon: Star },
        {
            label: "Profile",
            href: "/dashboard/seller/profile",
            icon: UserRound,
        },
    ],
    admin: [
        { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
        { label: "Users", href: "/dashboard/admin/users", icon: Users },
        { label: "Sellers", href: "/dashboard/admin/sellers", icon: UserCheck },
        {
            label: "Products",
            href: "/dashboard/admin/products",
            icon: Package,
        },
        { label: "Orders", href: "/dashboard/admin/orders", icon: Receipt },
        {
            label: "Payments",
            href: "/dashboard/admin/payments",
            icon: Wallet,
        },
        {
            label: "Reviews",
            href: "/dashboard/admin/reviews",
            icon: Star,
        },
        { label: "Profile", href: "/dashboard/admin/profile", icon: UserRound },
    ],
};

const roleTitles: Record<DashboardRole, string> = {
    buyer: "Buyer Dashboard",
    seller: "Seller Dashboard",
    admin: "Admin Dashboard",
};

const roleChipClasses: Record<DashboardRole, string> = {
    buyer: "bg-[#F3EAFB] text-[#59349A]",
    seller: "bg-[#BE3984]/10 text-[#BE3984]",
    admin: "bg-[#401047] text-white",
};

interface DashboardUser {
    name: string;
    email: string;
    image?: string | null;
}

interface DashboardChromeProps {
    role: DashboardRole;
    user: DashboardUser;
    children: React.ReactNode;
}

/* -------------------------------- Avatar --------------------------------- */

function UserAvatar({
    user,
    className = "h-10 w-10",
}: {
    user: DashboardUser;
    className?: string;
}) {
    // OAuth and legacy accounts can have a null/undefined name; trimming it
    // here keeps every dashboard avatar from throwing on render.
    const initial =
        (user.name ?? "").trim().charAt(0).toUpperCase() || "?";

    if (user.image) {
        return (
            // `unoptimized` so arbitrary avatar hosts (Google, Discord, …)
            // render without needing remotePatterns configuration.
            <Image
                src={user.image}
                alt=""
                width={80}
                height={80}
                unoptimized
                className={`${className} shrink-0 rounded-full object-cover`}
            />
        );
    }

    return (
        <span
            aria-hidden="true"
            className={`${className} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#59349A] to-[#401047] text-sm font-bold text-white`}
        >
            {initial}
        </span>
    );
}

/* -------------------------------- Nav link ------------------------------- */

function NavLink({
    item,
    active,
    onNavigate,
}: {
    item: DashboardNavItem;
    active: boolean;
    onNavigate?: () => void;
}) {
    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${active
                    ? "bg-[#401047] text-white shadow-[0_10px_24px_-14px_rgba(64,16,71,0.8)]"
                    : "text-[#401047] hover:bg-[#F3EAFB] hover:text-[#59349A]"
                }`}
        >
            <motion.span
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.25 }}
                className={`flex ${active ? "text-[#D9A94A]" : "text-[#59349A]"}`}
            >
                <item.icon size={18} />
            </motion.span>

            <span className="flex-1">{item.label}</span>

            {active && (
                <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#D9A94A]"
                />
            )}
        </Link>
    );
}

/* ------------------------------ Chrome shell ----------------------------- */

/**
 * Shared dashboard frame: fixed sidebar (lg+), sticky top bar with profile
 * dropdown, and a slide-in drawer for mobile. Wraps every dashboard page.
 */
export default function DashboardChrome({
    role,
    user,
    children,
}: DashboardChromeProps) {
    const pathname = usePathname();
    const router = useRouter();
    const items = navConfig[role];

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    // Exact match wins, otherwise the longest matching prefix so nested routes
    // (e.g. /dashboard/seller/products/add) highlight the right item.
    const activeItem = useMemo(() => {
        const exact = items.find((item) => item.href === pathname);
        if (exact) return exact;

        const prefixed = items
            .filter((item) => pathname.startsWith(`${item.href}/`))
            .sort((a, b) => b.href.length - a.href.length);

        return prefixed[0] ?? items[0];
    }, [items, pathname]);

    const handleLogout = useCallback(async () => {
        setDrawerOpen(false);
        setProfileOpen(false);

        try {
            await authClient.signOut();
        } finally {
            router.push("/");
            router.refresh();
        }
    }, [router]);

    // Close overlays whenever the route changes — adjusted during render
    // (the React-recommended alternative to setState inside an effect).
    const [lastPathname, setLastPathname] = useState(pathname);
    if (lastPathname !== pathname) {
        setLastPathname(pathname);
        if (drawerOpen) setDrawerOpen(false);
        if (profileOpen) setProfileOpen(false);
    }

    // Lock body scroll + Escape to close while the mobile drawer is open.
    useEffect(() => {
        if (!drawerOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setDrawerOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [drawerOpen]);

    // Close the profile dropdown on outside click or Escape.
    useEffect(() => {
        if (!profileOpen) return;

        const onPointerDown = (event: MouseEvent) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setProfileOpen(false);
            }
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setProfileOpen(false);
        };

        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("mousedown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [profileOpen]);

    const profileHref = `/dashboard/${role}/profile`;
    const roleTitle = roleTitles[role];

    const drawerNav = (
        <nav aria-label="Dashboard" className="flex flex-col gap-1.5 px-4">
            {items.map((item) => (
                <NavLink
                    key={item.href}
                    item={item}
                    active={item.href === activeItem.href}
                    onNavigate={() => setDrawerOpen(false)}
                />
            ))}
        </nav>
    );

    const profileCard = (
        <div className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-4">
            <div className="flex items-center gap-3">
                <UserAvatar user={user} />

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#401047]">
                        {user.name}
                    </p>
                    <p className="truncate text-xs text-[#77718B]">
                        {user.email}
                    </p>
                </div>
            </div>

            <span
                className={`mt-3 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${roleChipClasses[role]}`}
            >
                {role}
            </span>
        </div>
    );

    return (
        <>
            {/* ------------------------- Desktop sidebar ------------------------ */}
            <aside
                aria-label="Dashboard sidebar"
                className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col overflow-y-auto border-r border-[#E8CFF0] bg-white lg:flex"
            >
                {/* Brand — sits below the sticky site Navbar */}
                <div className="px-5 pt-[108px]">
                    <Link
                        href="/"
                        className="inline-block transition-transform duration-300 hover:scale-105"
                    >
                        <Image
                            src="/image/logo.png"
                            alt="PixelMart Logo"
                            width={130}
                            height={38}
                            priority
                        />
                    </Link>
                </div>

                <p className="flex items-center gap-2 px-5 pb-4 pt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F51EA]">
                    <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#D9A94A]"
                    />
                    {roleTitle}
                </p>

                <nav
                    aria-label="Dashboard"
                    className="flex flex-1 flex-col gap-1.5 px-4"
                >
                    {items.map((item) => (
                        <NavLink
                            key={item.href}
                            item={item}
                            active={item.href === activeItem.href}
                        />
                    ))}
                </nav>

                <div className="mt-auto px-4 pb-5 pt-6">
                    {profileCard}

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-md"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* --------------------------- Content area ------------------------- */}
            <div className="lg:pl-[260px]">
                <header className="sticky top-[92px] z-30 h-16 border-b border-[#E8CFF0] bg-white/80 backdrop-blur-md">
                    <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6">
                        {/* Mobile hamburger + page label */}
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setDrawerOpen(true)}
                                aria-label="Open navigation menu"
                                aria-expanded={drawerOpen}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#401047] text-white transition hover:bg-[#59349A] lg:hidden"
                            >
                                <Menu size={20} />
                            </button>

                            <div className="min-w-0">
                                <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-[#8F51EA]">
                                    {roleTitle}
                                </p>
                                <p className="truncate text-base font-extrabold leading-tight text-[#401047]">
                                    {activeItem.label}
                                </p>
                            </div>
                        </div>

                        {/* Role chip + profile dropdown */}
                        <div className="flex shrink-0 items-center gap-3">
                            <span
                                className={`hidden rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider sm:inline-flex ${roleChipClasses[role]}`}
                            >
                                {role}
                            </span>

                            <div className="relative" ref={profileRef}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setProfileOpen((open) => !open)
                                    }
                                    aria-haspopup="menu"
                                    aria-expanded={profileOpen}
                                    aria-label="Open profile menu"
                                    className="flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white py-1 pl-1 pr-3 transition-all duration-300 hover:border-[#8F51EA] hover:shadow-sm"
                                >
                                    <UserAvatar user={user} className="h-8 w-8" />

                                    <span className="hidden max-w-[130px] truncate text-xs font-bold text-[#401047] md:block">
                                        {user.name}
                                    </span>

                                    <ChevronDown
                                        size={15}
                                        className={`text-[#59349A] transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {profileOpen && (
                                        <motion.div
                                            role="menu"
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.18 }}
                                            className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-2 shadow-[0_24px_55px_-28px_rgba(64,16,71,0.5)]"
                                        >
                                            <div className="px-3 py-2">
                                                <p className="truncate text-sm font-bold text-[#401047]">
                                                    {user.name}
                                                </p>
                                                <p className="truncate text-xs text-[#77718B]">
                                                    {user.email}
                                                </p>
                                            </div>

                                            <div className="my-1 border-t border-[#E8CFF0]" />

                                            <Link
                                                href={profileHref}
                                                role="menuitem"
                                                onClick={() =>
                                                    setProfileOpen(false)
                                                }
                                                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#401047] transition hover:bg-[#F3EAFB] hover:text-[#59349A]"
                                            >
                                                <UserRound size={16} />
                                                Profile
                                            </Link>

                                            <button
                                                type="button"
                                                role="menuitem"
                                                onClick={handleLogout}
                                                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#BE3984] transition hover:bg-[#BE3984]/10"
                                            >
                                                <LogOut size={16} />
                                                Logout
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </header>

                {children}
            </div>

            {/* -------------------------- Mobile drawer ------------------------- */}
            <AnimatePresence>
                {drawerOpen && (
                    <div className="fixed inset-0 z-[60] lg:hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setDrawerOpen(false)}
                            className="absolute inset-0 bg-[#401047]/40"
                            aria-hidden="true"
                        />

                        <motion.aside
                            role="dialog"
                            aria-modal="true"
                            aria-label="Dashboard navigation"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{
                                type: "tween",
                                duration: 0.3,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-y-0 left-0 flex w-[286px] max-w-[85vw] flex-col overflow-y-auto bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between px-4 pb-4 pt-5">
                                <Link
                                    href="/"
                                    onClick={() => setDrawerOpen(false)}
                                    className="inline-block transition-transform duration-300 hover:scale-105"
                                >
                                    <Image
                                        src="/image/logo.png"
                                        alt="PixelMart Logo"
                                        width={120}
                                        height={35}
                                    />
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => setDrawerOpen(false)}
                                    aria-label="Close navigation menu"
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8CFF0] text-[#401047] transition hover:bg-[#F3EAFB]"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <p className="flex items-center gap-2 px-5 pb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F51EA]">
                                <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#D9A94A]"
                                />
                                {roleTitle}
                            </p>

                            {drawerNav}

                            <div className="mt-auto px-4 pb-6 pt-6">
                                {profileCard}

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#401047] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-md"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
