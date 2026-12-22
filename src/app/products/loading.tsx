/**
 * Loading state for the product catalog — mirrors the hero + card grid
 * layout of /products using the app's skeleton styling.
 */
export default function ProductsLoading() {
    return (
        <main
            role="status"
            aria-live="polite"
            className="min-h-[70vh] bg-[#FDF5F3] px-4 py-16"
        >
            <div className="mx-auto max-w-7xl">
                {/* Hero skeleton */}
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mx-auto mb-5 h-8 w-48 animate-pulse rounded-full bg-[#E8CFF0]" />
                    <div className="mx-auto h-10 w-full max-w-md animate-pulse rounded-xl bg-[#E8CFF0]" />
                    <div className="mx-auto mt-4 h-4 w-3/4 animate-pulse rounded-full bg-[#E8CFF0]" />
                    <div className="mx-auto mt-8 h-12 w-full max-w-lg animate-pulse rounded-xl bg-white shadow-sm ring-1 ring-[#E8CFF0]" />
                </div>

                {/* Filter chips skeleton */}
                <div className="mt-12 flex flex-wrap justify-center gap-3">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-9 w-24 animate-pulse rounded-full bg-white ring-1 ring-[#E8CFF0]"
                        />
                    ))}
                </div>

                {/* Product card grid skeleton */}
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse overflow-hidden rounded-2xl border border-[#E8CFF0] bg-white shadow-sm"
                        >
                            <div className="h-44 w-full bg-[#F0E7F2]" />
                            <div className="p-5">
                                <div className="h-3 w-20 rounded-full bg-[#F0E7F2]" />
                                <div className="mt-3 h-4 w-full rounded-full bg-[#F0E7F2]" />
                                <div className="mt-2 h-4 w-2/3 rounded-full bg-[#F0E7F2]" />
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="h-5 w-16 rounded-full bg-[#F0E7F2]" />
                                    <div className="h-8 w-24 rounded-lg bg-[#F0E7F2]" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <span className="sr-only">Loading products…</span>
            </div>
        </main>
    );
}
