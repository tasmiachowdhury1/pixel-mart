
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const hasSession = Boolean(
        request.cookies.get("__Secure-better-auth.session_token")?.value ||
        request.cookies.get("better-auth.session_token")?.value
    );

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
