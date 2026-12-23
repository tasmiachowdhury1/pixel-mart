import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardChrome from "@/components/dashboard/DashboardChrome";

/**
 * Server-side guard for every seller dashboard route: unauthenticated guests
 * are sent to login with a callback, and signed-in users with another role
 * land on /unauthorized.
 */
export default async function SellerDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login?callbackURL=/dashboard/seller");
    }

    if (session.user.role !== "seller") {
        redirect("/unauthorized");
    }

    return (
        <DashboardChrome
            role="seller"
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
