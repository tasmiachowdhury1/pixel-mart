/**
 * Loading state for the checkout flow — mirrors the order summary and
 * payment form layout of /checkout.
 */
export default function CheckoutLoading() {
    return (
        <main
            role="status"
            aria-live="polite"
            className="min-h-[70vh] bg-[#FDF5F3] px-4 py-16"
        >
            <div className="mx-auto max-w-5xl">
                {/* Heading */}
                <div className="text-center">
                    <div className="mx-auto h-9 w-64 animate-pulse rounded-xl bg-[#E8CFF0]" />
                    <div className="mx-auto mt-4 h-4 w-80 max-w-full animate-pulse rounded-full bg-[#E8CFF0]" />
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-5">
                    {/* Payment form skeleton */}
                    <div className="animate-pulse rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm lg:col-span-3">
                        <div className="h-5 w-40 rounded-full bg-[#F0E7F2]" />

                        <div className="mt-6 space-y-5">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={index}>
                                    <div className="h-3.5 w-24 rounded-full bg-[#F0E7F2]" />
                                    <div className="mt-2 h-12 w-full rounded-xl bg-[#F0E7F2]" />
                                </div>
                            ))}
                        </div>

                        <div className="mt-7 h-14 w-full animate-pulse rounded-xl bg-[#F0E7F2]" />
                    </div>

                    {/* Order summary skeleton */}
                    <div className="animate-pulse rounded-3xl border border-[#E8CFF0] bg-white p-7 shadow-sm lg:col-span-2">
                        <div className="h-5 w-36 rounded-full bg-[#F0E7F2]" />

                        <div className="mt-6 space-y-4">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={index} className="flex gap-3">
                                    <div className="h-12 w-12 shrink-0 rounded-lg bg-[#F0E7F2]" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3.5 w-full rounded-full bg-[#F0E7F2]" />
                                        <div className="h-3 w-16 rounded-full bg-[#F0E7F2]" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-3 border-t border-[#E8CFF0] pt-5">
                            <div className="h-3.5 w-full rounded-full bg-[#F0E7F2]" />
                            <div className="h-3.5 w-2/3 rounded-full bg-[#F0E7F2]" />
                            <div className="h-5 w-28 rounded-full bg-[#F0E7F2]" />
                        </div>
                    </div>
                </div>

                <span className="sr-only">Loading checkout…</span>
            </div>
        </main>
    );
}
