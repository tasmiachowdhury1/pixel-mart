import { Sparkles } from "lucide-react";

/**
 * Root route-loading UI — shown during route transitions while the next
 * page segment streams in. Branded with PixelMart's palette so it feels
 * like part of the product rather than a browser spinner.
 */
export default function Loading() {
    return (
        <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#FDF5F3] px-5 py-16">
            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Ambient glows */}
            <div
                className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#E8CFF0]/60 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#D9A94A]/12 blur-3xl"
                aria-hidden="true"
            />

            <div
                role="status"
                aria-live="polite"
                className="relative z-10 w-full max-w-xs text-center"
            >
                {/* Pixel spinner */}
                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center">
                    <span className="absolute inset-0 animate-spin rounded-2xl border-[3px] border-[#E8CFF0] border-t-[#59349A]" />
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#59349A] to-[#401047] text-white shadow-lg shadow-[#59349A]/25">
                        <Sparkles size={22} className="animate-pulse" />
                    </span>
                </div>

                {/* Brand pulse */}
                <p className="text-lg font-black tracking-tight text-[#401047]">
                    Pixel
                    <span className="text-[#8F51EA]">Mart</span>
                </p>

                {/* Skeleton blocks */}
                <div className="mx-auto mt-6 space-y-3" aria-hidden="true">
                    <div className="h-3 w-full animate-pulse rounded-full bg-[#E8CFF0]" />
                    <div className="mx-auto h-3 w-3/4 animate-pulse rounded-full bg-[#E8CFF0]" />
                    <div className="mx-auto h-3 w-1/2 animate-pulse rounded-full bg-[#E8CFF0]" />
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8F51EA]">
                    Loading
                </p>

                <span className="sr-only">Loading page…</span>
            </div>
        </main>
    );
}
