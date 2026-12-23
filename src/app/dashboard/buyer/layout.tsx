import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardChrome from "@/components/dashboard/DashboardChrome";

/**
 * Server-side guard for every buyer dashboard route: unauthenticated guests
 * are sent to login with a callback, and signed-in users with another role
 * land on /unauthorized.
 */
export default async function BuyerDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login?callbackURL=/dashboard/buyer");
    }

    if (session.user.role !== "buyer") {
        redirect("/unauthorized");
    }

    return (
        <DashboardChrome
            role="buyer"
            user={{
                name: session.user.name,
                email: session.user.email,
                image: session.user.image,
            }}
        >
            {children}
        </DashboardChrome>
    );
}
