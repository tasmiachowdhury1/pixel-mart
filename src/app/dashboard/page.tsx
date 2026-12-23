
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
        headers: requestHeaders,
    });

    return (
        <pre className="p-8">
            {JSON.stringify(
                {
                    sessionFound: !!session,
                    user: session?.user
                        ? {
                            id: session.user.id,
                            email: session.user.email,
                            role: session.user.role,
                        }
                        : null,
                    hasCookie: requestHeaders.has("cookie"),
                },
                null,
                2
            )}
        </pre>
    );
}
