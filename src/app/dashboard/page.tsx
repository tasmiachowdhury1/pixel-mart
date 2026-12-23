
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

const DASHBOARD_ROLES = ["buyer", "seller", "admin"] as const;

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login?callbackURL=/dashboard");
    }

    const role = session.user.role;

    if (!DASHBOARD_ROLES.includes(role as (typeof DASHBOARD_ROLES)[number])) {
        redirect("/unauthorized");
    }

    redirect(`/dashboard/${role}`);
}
