
import {
    ShieldCheck,
    Download,
    Wallet,
    BadgeCheck,
    ArrowUpRight,
} from "lucide-react";

const features = [
    {
        number: "01",
        icon: ShieldCheck,
        title: "Secure Purchases",
        description:
            "Shop with confidence through secure payment processing and a reliable purchasing experience.",
    },
    {
        number: "02",
        icon: Download,
        title: "Instant Downloads",
        description:
            "Get immediate access to your purchased digital products without waiting for delivery.",
    },
    {
        number: "03",
        icon: Wallet,
        title: "Creator-Friendly",
        description:
            "Give independent creators the tools they need to publish products, manage sales, and grow.",
    },
    {
        number: "04",
        icon: BadgeCheck,
        title: "Transparent Information",
        description:
            "Explore clear product descriptions, previews, ratings, and pricing before making a purchase.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            {/* Decoration: rotated diamonds */}
            <div className="pointer-events-none absolute -right-24 top-28 h-44 w-44 rotate-45 rounded-3xl border-2 border-[#8F51EA]/25" />
            <div className="pointer-events-none absolute right-44 top-80 h-20 w-20 rotate-45 rounded-2xl border border-[#D9A94A]/50" />
            <div className="pointer-events-none absolute -left-20 bottom-28 h-36 w-36 rotate-45 rounded-3xl border border-[#E8CFF0]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        The PixelMart Difference
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Why Choose{" "}
                        <span className="text-[#D9A94A]">
                            PixelMart?
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Everything you need to discover creative digital
                        resources or turn your creativity into income.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.number}
                                className="group relative overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#8F51EA] hover:shadow-xl"
                            >
                                {/* Number */}
                                <span className="absolute right-6 top-5 text-4xl font-black text-[#E8CFF0] transition-colors duration-300 group-hover:text-[#DCC1E9]">
                                    {feature.number}
                                </span>

                                {/* Icon */}
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A] transition-all duration-300 group-hover:bg-[#401047] group-hover:text-white group-hover:rotate-6">
                                    <Icon size={27} strokeWidth={1.8} />
                                </div>

                                {/* Content */}
                                <h3 className="mb-3 text-lg font-bold text-[#401047]">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-7 text-[#77718B]">
                                    {feature.description}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-[#F0E5F2] pt-4">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#8F51EA]">
                                        PixelMart Benefits
                                    </span>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-[#BE3984] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
