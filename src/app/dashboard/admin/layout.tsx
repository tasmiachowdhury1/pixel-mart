import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardChrome from "@/components/dashboard/DashboardChrome";

/**
 * Server-side guard for every admin dashboard route: unauthenticated guests
 * are sent to login with a callback, and signed-in users with another role
 * land on /unauthorized.
 */
export default async function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login?callbackURL=/dashboard/admin");
    }

    if (session.user.role !== "admin") {
        redirect("/unauthorized");
    }

    return (
        <DashboardChrome
            role="admin"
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
