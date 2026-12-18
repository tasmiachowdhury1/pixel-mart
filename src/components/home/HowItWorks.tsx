
import {
    Search,
    ShoppingCart,
    CreditCard,
    Download,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Explore Products",
        description:
            "Browse our collection of digital products and discover resources that match your needs.",
        icon: Search,
    },
    {
        number: "02",
        title: "Choose Your Product",
        description:
            "Explore product details, compare options, and select the perfect digital product.",
        icon: ShoppingCart,
    },
    {
        number: "03",
        title: "Complete Your Purchase",
        description:
            "Enjoy a smooth and secure checkout experience with our simple payment process.",
        icon: CreditCard,
    },
    {
        number: "04",
        title: "Download Instantly",
        description:
            "Get instant access to your purchased digital products and start creating.",
        icon: Download,
    },
];

const HowItWorks = () => {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] py-20 md:py-24">

            {/* Decoration: diagonal stripes + step trail */}
            <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rotate-12 bg-[repeating-linear-gradient(45deg,#8F51EA_0px,#8F51EA_2px,transparent_2px,transparent_16px)] opacity-15" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-[#D9A94A]/30 lg:block" />
            <div className="pointer-events-none absolute -left-24 bottom-16 h-48 w-48 rounded-full border border-[#E8CFF0]" />

            <div className="relative mx-auto max-w-7xl px-5 md:px-8">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        Simple Process
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        How <span className="text-[#D9A94A]">PixelMart</span> Works
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Getting your favorite digital products is easier than
                        ever. Follow these four simple steps and start creating.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="group relative rounded-2xl border border-purple-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl"
                            >
                                {/* Number */}
                                <div className="mb-6 flex items-center justify-between">
                                    <span className="text-4xl font-extrabold text-purple-100 transition-colors group-hover:text-purple-200">
                                        {step.number}
                                    </span>

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {step.description}
                                </p>

                                {/* Bottom Accent */}
                                <div className="mt-6 h-1 w-12 rounded-full bg-purple-400 transition-all duration-300 group-hover:w-20 group-hover:bg-purple-600" />

                                {/* Arrow */}
                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-purple-300 lg:block">
                                        <ArrowRight size={25} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-12 text-center">
                    <p className="text-sm font-medium text-gray-600">
                        Your next creative project starts with{" "}
                        <span className="font-bold text-purple-600">
                            PixelMart.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;

