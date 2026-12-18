
import Link from "next/link";
import { ArrowRight, Sparkles, Store } from "lucide-react";

const CallToAction = () => {
    return (
        <section className="relative overflow-hidden bg-[#FDF5F3] px-5 py-20 sm:px-8 lg:px-16">

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-sm font-semibold text-[#59349A]">
                        <Sparkles size={14} />
                        Start Your Journey
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#401047] sm:text-4xl lg:text-5xl">
                        Ready to Explore{" "}
                        <span className="text-[#D9A94A]">
                            PixelMart?
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#77718B] sm:text-lg">
                        Discover amazing digital products or share your
                        creativity with a community of talented creators.
                    </p>
                </div>

                {/* CTA Card */}
                <div className="group relative mx-auto max-w-4xl transition-all duration-300 hover:-translate-y-2">

                    {/* Spotlight glow behind the card */}
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8CFF0]/60 blur-3xl" />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9A94A]/18 blur-3xl" />

                    {/* Gold corner accents */}
                    <span className="pointer-events-none absolute -left-3 -top-3 h-7 w-7 border-l-2 border-t-2 border-[#D9A94A]" />
                    <span className="pointer-events-none absolute -right-3 -top-3 h-7 w-7 border-r-2 border-t-2 border-[#D9A94A]" />
                    <span className="pointer-events-none absolute -bottom-3 -left-3 h-7 w-7 border-b-2 border-l-2 border-[#D9A94A]" />
                    <span className="pointer-events-none absolute -bottom-3 -right-3 h-7 w-7 border-b-2 border-r-2 border-[#D9A94A]" />

                    <div className="rounded-2xl border border-[#E8CFF0] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:border-[#8F51EA] hover:shadow-xl md:p-12">

                        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8CFF0] text-[#59349A] transition-all duration-300 group-hover:bg-[#401047] group-hover:text-white">
                            <Sparkles size={27} strokeWidth={1.8} />
                        </div>

                        <h3 className="text-xl font-bold text-[#401047] md:text-2xl">
                            Turn Your Ideas Into{" "}
                            <span className="text-[#D9A94A]">
                                Something Amazing
                            </span>
                        </h3>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#77718B]">
                            Find the perfect resources for your next project
                            or become a seller and let the world discover your work.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#401047] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59349A] hover:shadow-lg"
                            >
                                Explore Products
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8CFF0] bg-white px-7 py-3.5 text-sm font-semibold text-[#59349A] transition-all duration-300 hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                            >
                                <Store size={18} />
                                Become a Seller
                            </Link>
                        </div>

                        {/* Bottom Accent */}
                        <div className="mx-auto mt-8 h-1 w-12 rounded-full bg-[#D9A94A] transition-all duration-300 group-hover:w-24" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
