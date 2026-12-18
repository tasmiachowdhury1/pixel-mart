
import Link from "next/link";
import {
    LayoutTemplate,
    Palette,
    Image,
    Code2,
    BookOpen,
    Layers3,
    ArrowUpRight,
} from "lucide-react";

const categories = [
    {
        id: "1",
        name: "Website Templates",
        description: "Ready-to-use website designs and templates.",
        icon: LayoutTemplate,
        count: "Templates",
    },
    {
        id: "2",
        name: "UI Kits",
        description: "Beautiful UI kits and interface components.",
        icon: Palette,
        count: "Design Resources",
    },
    {
        id: "3",
        name: "Graphics & Illustrations",
        description: "Creative graphics, illustrations, and visuals.",
        icon: Image,
        count: "Creative Assets",
    },
    {
        id: "4",
        name: "Source Code",
        description: "Useful source-code packages and projects.",
        icon: Code2,
        count: "Code Resources",
    },
    {
        id: "5",
        name: "E-books",
        description: "Digital books, guides, and learning materials.",
        icon: BookOpen,
        count: "Digital Books",
    },
    {
        id: "6",
        name: "Presentation Templates",
        description: "Professional slides and presentation designs.",
        icon: Layers3,
        count: "Presentation Assets",
    },
];

export default function Categories() {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-4 py-20 sm:px-6 lg:px-8">
            {/* Decorative backgrounds */}
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-2 border-dashed border-[#8F51EA]/25" />
            <div className="pointer-events-none absolute right-28 top-44 h-16 w-16 rounded-full border border-[#D9A94A]/50" />
            <div className="pointer-events-none absolute -left-24 bottom-16 h-48 w-48 rounded-full border border-[#E8CFF0]" />

            <div className="relative mx-auto max-w-[1400px]">

                {/* Section heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        Explore Categories
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Find the Perfect
                        <span className="text-[#D9A94A]"> Digital Assets</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Explore a collection of digital resources created to
                        help you design, develop, and create something amazing.
                    </p>
                </div>

                {/* Category cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.id}
                                href={`/products?category=${encodeURIComponent(category.name)}`}
                                className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 shadow-[0_5px_25px_rgba(64,16,71,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA]/50 hover:shadow-[0_15px_35px_rgba(64,16,71,0.12)]"
                            >
                                {/* Decorative corner */}
                                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#E8CFF0]/40 transition-transform duration-300 group-hover:scale-150" />

                                <div className="relative flex items-start justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8CFF0]/60 text-[#59349A] transition-all duration-300 group-hover:bg-[#401047] group-hover:text-white">
                                        <Icon size={27} strokeWidth={1.8} />
                                    </div>

                                    <ArrowUpRight
                                        size={22}
                                        className="text-[#A18BA5] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8F51EA]"
                                    />
                                </div>

                                <div className="relative mt-7">
                                    <h3 className="text-xl font-bold text-[#401047]">
                                        {category.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-[#77718B]">
                                        {category.description}
                                    </p>
                                </div>

                                <div className="relative mt-auto pt-6">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                        {category.count}
                                    </span>
                                </div>

                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D9A94A] transition-all duration-300 group-hover:w-full" />
                            </Link>
                        );
                    })}
                </div>

                {/* Explore all */}
                <div className="mt-12 text-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A] hover:shadow-lg"
                    >
                        Explore All Products
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
