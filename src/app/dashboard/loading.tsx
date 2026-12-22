import { LoadingBlock, StatsSkeleton } from "@/components/dashboard/States";

/**
 * Loading state for the dashboard route group — reuses the stat-card and
 * block skeletons shared across dashboard pages.
 */
export default function DashboardLoading() {
    return (
        <main
            role="status"
            aria-live="polite"
            className="min-h-[70vh] bg-[#FDF5F3] px-4 py-10"
        >
            <div className="mx-auto max-w-7xl">
                {/* Page heading skeleton */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="h-8 w-56 animate-pulse rounded-xl bg-[#E8CFF0]" />
                        <div className="mt-3 h-4 w-72 animate-pulse rounded-full bg-[#E8CFF0]" />
                    </div>
                    <div className="h-11 w-40 animate-pulse rounded-xl bg-[#E8CFF0]" />
                </div>

                {/* Stat cards */}
                <div className="mt-8">
                    <StatsSkeleton count={4} />
                </div>

                {/* Content panels */}
                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                    <div className="h-72 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white/70 p-6">
                        <div className="h-4 w-32 rounded-full bg-[#F0E7F2]" />
                        <div className="mt-5 space-y-3">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-10 w-full rounded-lg bg-[#F0E7F2]"
                                />
                            ))}
                        </div>
                    </div>

                    <div className="h-72 animate-pulse rounded-2xl border border-[#E8CFF0] bg-white/70 p-6">
                        <div className="h-4 w-40 rounded-full bg-[#F0E7F2]" />
                        <div className="mt-5 space-y-3">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-10 w-full rounded-lg bg-[#F0E7F2]"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-5">
                    <LoadingBlock label="Loading your dashboard…" />
                </div>

                <span className="sr-only">Loading dashboard…</span>
            </div>
        </main>
    );
}
