
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function proxyRequest(
    request: NextRequest,
    context: { params: Promise<{ path: string[] }> }
) {
    try {
        if (!API_URL) {
            return NextResponse.json(
                { success: false, message: "Backend API URL is not configured." },
                { status: 500 }
            );
        }

        const { path } = await context.params;

        if (!path || path.length === 0) {
            return NextResponse.json(
                { success: false, message: "API endpoint not found." },
                { status: 404 }
            );
        }

        const backendUrl = new URL(
            `/api/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`,
            API_URL
        );

        const headers = new Headers();

        // Forward the Better Auth session cookie.
        const cookie = request.headers.get("cookie");

        if (cookie) {
            headers.set("cookie", cookie);
        }

        // Forward request headers.
        const contentType = request.headers.get("content-type");
        const authorization = request.headers.get("authorization");

        if (contentType) {
            headers.set("content-type", contentType);
        }

        if (authorization) {
            headers.set("authorization", authorization);
        }

        const method = request.method;

        const response = await fetch(backendUrl, {
            method,
            headers,
            body:
                method === "GET" || method === "HEAD"
                    ? undefined
                    : await request.arrayBuffer(),
            cache: "no-store",
            redirect: "manual",
        });

        const responseHeaders = new Headers();

        const responseContentType = response.headers.get("content-type");

        if (responseContentType) {
            responseHeaders.set("content-type", responseContentType);
        }

        const setCookies = response.headers.getSetCookie?.() ?? [];
        for (const setCookie of setCookies) {
            responseHeaders.append("set-cookie", setCookie);
        }

        responseHeaders.set("cache-control", "no-store");

        return new NextResponse(response.body, {
            status: response.status,
            headers: responseHeaders,
        });
    } catch (error) {
        console.error("Backend proxy error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Unable to connect to the backend.",
            },
            { status: 502 }
        );
    }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const PUT = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
export const HEAD = proxyRequest;
