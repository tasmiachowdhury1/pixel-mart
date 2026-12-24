
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_API_URL;

async function handler(
    request: NextRequest,
    context: { params: Promise<{ path: string[] }> }
) {
    try {
        if (!BACKEND_URL) {
            return NextResponse.json(
                {
                    success: false,
                    message: "BACKEND_API_URL is not configured.",
                },
                { status: 500 }
            );
        }

        const { path } = await context.params;

        const backendPath = path
            .map((segment) => encodeURIComponent(segment))
            .join("/");

        const url = `${BACKEND_URL.replace(/\/+$/, "")}/api/${backendPath}${request.nextUrl.search}`;

        const headers = new Headers();

        // Forward the Better Auth session cookie.
        const cookie = request.headers.get("cookie");

        if (cookie) {
            headers.set("cookie", cookie);
        }

        // Forward content type for requests containing a body.
        const contentType = request.headers.get("content-type");

        if (contentType) {
            headers.set("content-type", contentType);
        }

        const hasBody = !["GET", "HEAD"].includes(request.method);

        const response = await fetch(url, {
            method: request.method,
            headers,
            body: hasBody
                ? await request.arrayBuffer()
                : undefined,
            cache: "no-store",
            redirect: "manual",
        });

        const responseHeaders = new Headers();

        const responseContentType =
            response.headers.get("content-type");

        if (responseContentType) {
            responseHeaders.set("content-type", responseContentType);
        }

        return new Response(response.body, {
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

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const PUT = handler;
export const DELETE = handler;
