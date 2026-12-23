"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
    Menu,
    X,
    Search,
    UserRound,
    LayoutDashboard,
    LogOut,
    Sparkles,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { motion } from "framer-motion";

type UserRole = "buyer" | "seller" | "admin";

interface NavbarUser {
    name: string;
    email?: string;
    role: UserRole;
}

interface NavbarProps {
    user?: NavbarUser | null;
    onLogout?: () => void | Promise<void>;
}

interface SearchProduct {
    _id: string;
    name: string;
    slug: string;
}

interface SearchApiResponse {
    success: boolean;
    products: SearchProduct[];
    message?: string;
}

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Explore Products", href: "/products" },
    { name: "Explore Creators", href: "/creators" },
    { name: "Become a Seller", href: "/become-a-seller" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

const dashboardRoutes: Record<UserRole, string> = {
    buyer: "/dashboard/buyer",
    seller: "/dashboard/seller",
    admin: "/dashboard/admin",
};

export default function Navbar({
    user: propUser = null,
    onLogout,
}: NavbarProps) {
    const pathname = usePathname();
    const router = useRouter();

    // Get the current Better Auth session
    const { data: session, isPending } = authClient.useSession();

    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searching, setSearching] = useState(false);
    const [searchError, setSearchError] = useState("");

    // Get the logged-in user from Better Auth
    const sessionUser = session?.user as
        | {
            name: string;
            email?: string;
            role?: UserRole;
        }
        | undefined;

    const user = sessionUser
        ? {
            name: sessionUser.name,
            email: sessionUser.email,
            role: sessionUser.role || "buyer",
        }
        : propUser;

    const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query || searching) return;

        try {
            setSearching(true);
            setSearchError("");

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/products?search=${encodeURIComponent(query)}&page=1&limit=10`
            );

            const data: SearchApiResponse = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to search products");
            }

            if (!data.products || data.products.length === 0) {
                setSearchError("No matching products found.");
                return;
            }

            const exactMatch = data.products.find(
                (product) =>
                    product.name.toLowerCase() === query.toLowerCase() ||
                    product.slug.toLowerCase() === query.toLowerCase()
            );

            const selectedProduct = exactMatch || data.products[0];

            setSearchQuery("");
            setMenuOpen(false);
            router.push(`/products/${selectedProduct._id}`);
        } catch (error) {
            console.error("Product search failed:", error);
            setSearchError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setSearching(false);
        }
    };

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const handleNavigation = () => {
        setMenuOpen(false);
    };

    const handleLogout = async () => {
        setMenuOpen(false);

        try {
            if (onLogout) {
                await onLogout();
            } else {
                await authClient.signOut();
            }

            router.push("/");
            router.refresh();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    const dashboardRoute = dashboardRoutes[user?.role || "buyer"];

    return (
        <motion.header
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="sticky top-0 z-50 bg-transparent px-4 pt-4 pb-2 sm:px-6"
        >
            <div className="mx-auto max-w-[1500px] overflow-hidden rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] shadow-[0_8px_30px_rgba(64,16,71,0.09)]">

                <div className="flex h-[68px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-6">

                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={handleNavigation}
                        className="group flex shrink-0 items-center transition-transform duration-300 hover:scale-105"
                    >
                        <Image
                            src="/image/logo.png"
                            alt="PixelMart Logo"
                            width={140}
                            height={40}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-0.5 xl:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 ${isActive(link.href)
                                    ? "bg-[#401047] text-white shadow-md"
                                    : "text-[#401047] hover:bg-[#E8CFF0]"
                                    }`}
                            >
                                {link.name}

                                {isActive(link.href) && (
                                    <span className="absolute -bottom-2 left-1/2 h-1 w-7 -translate-x-1/2 rounded-full bg-[#D9A94A]" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Search */}
                    <div className="hidden w-full max-w-[190px] xl:block">
                        <form
                            onSubmit={handleSearch}
                            className="flex items-center rounded-full border border-[#E8CFF0] bg-white/80 px-4 py-2.5 transition-all focus-within:border-[#8F51EA] focus-within:ring-2 focus-within:ring-[#E8CFF0]"
                        >
                            <motion.span
                                animate={{ scale: [1, 1.15, 1] }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex shrink-0"
                            >
                                <Search size={17} className="text-[#59349A]" />
                            </motion.span>

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setSearchError("");
                                }}
                                placeholder="Search products..."
                                className="ml-2 w-full bg-transparent text-xs text-[#401047] outline-none placeholder:text-[#A18BA5]"
                            />

                            <button
                                type="submit"
                                disabled={searching}
                                className="sr-only"
                            >
                                Search
                            </button>
                        </form>

                        {searchError && (
                            <p className="absolute mt-2 rounded-lg bg-white px-3 py-2 text-xs text-red-600 shadow">
                                {searchError}
                            </p>
                        )}
                    </div>

                    {/* Desktop Authentication */}
                    <div className="hidden items-center gap-2 xl:flex">
                        {isPending ? (
                            <div className="h-9 w-24 animate-pulse rounded-full bg-[#E8CFF0]" />
                        ) : user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#401047] transition hover:bg-[#E8CFF0]"
                                >
                                    <LayoutDashboard size={17} />
                                    Dashboard
                                </Link>

                                <Link
                                    href={`${dashboardRoute}/profile`}
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8CFF0] bg-white/80 text-[#401047] transition hover:bg-[#E8CFF0]"
                                    title="Profile"
                                >
                                    <UserRound size={17} />
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 rounded-full bg-[#401047] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#59349A]"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#401047] transition hover:bg-[#E8CFF0]"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="rounded-full bg-[#401047] px-6 py-2.5 text-[13px] font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#59349A] hover:shadow-lg"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        onClick={() => setMenuOpen(!menuOpen)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#401047] text-white transition hover:bg-[#59349A] xl:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        <motion.span
                            key={menuOpen ? "close" : "menu"}
                            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            className="flex"
                        >
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </motion.span>
                    </motion.button>
                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <div className="border-t border-[#E8CFF0] bg-[#FDF5F3] px-4 py-5 sm:px-6 xl:hidden">

                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={handleNavigation}
                                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive(link.href)
                                        ? "bg-[#401047] text-white"
                                        : "text-[#401047] hover:bg-[#E8CFF0]"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Search */}
                        <form
                            onSubmit={handleSearch}
                            className="mt-4 flex items-center rounded-xl border border-[#E8CFF0] bg-white/80 px-4 py-3"
                        >
                            <Search size={18} className="text-[#59349A]" />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setSearchError("");
                                }}
                                placeholder="Search products..."
                                className="ml-3 w-full bg-transparent text-sm text-[#401047] outline-none"
                            />

                            <button
                                type="submit"
                                disabled={searching}
                                className="text-sm font-semibold text-[#59349A] disabled:opacity-50"
                            >
                                {searching ? "..." : "Go"}
                            </button>
                        </form>

                        {searchError && (
                            <p className="mt-2 text-sm text-red-600">
                                {searchError}
                            </p>
                        )}

                        {/* Mobile Authentication */}
                        <div className="mt-5 flex flex-col gap-3 border-t border-[#E8CFF0] pt-5">
                            {isPending ? (
                                <div className="h-12 animate-pulse rounded-xl bg-[#E8CFF0]" />
                            ) : user ? (
                                <>
                                    <Link
                                        href="/dashboard"
                                        onClick={handleNavigation}
                                        className="flex items-center gap-3 rounded-xl bg-[#E8CFF0] px-4 py-3 font-semibold text-[#401047]"
                                    >
                                        <LayoutDashboard size={19} />
                                        Dashboard

                                        <span className="ml-auto text-xs capitalize text-[#59349A]">
                                            {user.role}
                                        </span>
                                    </Link>

                                    <Link
                                        href={`${dashboardRoute}/profile`}
                                        onClick={handleNavigation}
                                        className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-[#401047] hover:bg-[#E8CFF0]"
                                    >
                                        <UserRound size={19} />
                                        Profile
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-5 py-3 font-semibold text-white transition hover:bg-[#59349A]"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={handleNavigation}
                                        className="rounded-xl border border-[#401047] px-5 py-3 text-center font-semibold text-[#401047] transition hover:bg-[#E8CFF0]"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        href="/register"
                                        onClick={handleNavigation}
                                        className="rounded-xl bg-[#401047] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#59349A]"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>

                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#8B6B91]">
                            <motion.span
                                animate={{ rotate: [0, 20, -20, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex"
                            >
                                <Sparkles size={14} className="text-[#D9A94A]" />
                            </motion.span>
                            Discover something creative with PixelMart
                        </div>
                    </div>
                )}
            </div>
        </motion.header>
    );
}