import { NextResponse, type NextRequest } from "next/server";

/**
 * Better Auth session cookie (default prefix `better-auth` + `session_token`,
 * confirmed against node_modules/better-auth — src/lib/auth.ts does not
 * override the cookie config).
 */
const SESSION_COOKIE = "better-auth.session_token";

/**
 * Guards routes that require a signed-in user before the page (and its
 * server-side role checks) ever run. Presence of the cookie only proves a
 * session *might* exist — the dashboard layouts re-validate it server-side.
 */
export function proxy(request: NextRequest) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

    if (!hasSession) {
        const { pathname, search } = request.nextUrl;
        const callbackURL = encodeURIComponent(pathname + search);

        return NextResponse.redirect(
            new URL(`/login?callbackURL=${callbackURL}`, request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/checkout/:path*", "/become-a-seller"],
};
