"use client";

import { useEffect } from "react";

/**
 * Last-resort error boundary for the root layout. It replaces the whole
 * document (including the root layout), so it renders its own <html> and
 * <body> and uses inline styles — it cannot rely on globals.css, fonts,
 * or any other file the root layout would normally provide.
 */
export default function GlobalError({
    error,
    retry,
    reset,
}: {
    error: Error & { digest?: string };
    retry?: () => void;
    reset?: () => void;
}) {
    const handleRetry = retry ?? reset ?? (() => {});

    // Same reason as app/error.tsx: the fallback UI shows no message, so the
    // real cause must be logged or it is lost entirely. `error` may be any
    // thrown value, not necessarily an Error.
    useEffect(() => {
        console.error("Global error boundary caught:", error);
    }, [error]);

    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "24px",
                    backgroundColor: "#FDF5F3",
                    color: "#401047",
                    fontFamily:
                        "Figtree, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
                }}
            >
                <div
                    role="alert"
                    style={{
                        maxWidth: "560px",
                        width: "100%",
                        textAlign: "center",
                        padding: "40px 32px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #E8CFF0",
                        borderRadius: "24px",
                        boxShadow: "0 30px 70px -45px rgba(64,16,71,0.45)",
                    }}
                >
                    <div
                        style={{
                            width: "64px",
                            height: "64px",
                            margin: "0 auto 24px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "16px",
                            border: "1px solid #E8CFF0",
                            backgroundColor: "#F3EAFB",
                            color: "#59349A",
                            fontSize: "28px",
                        }}
                        aria-hidden="true"
                    >
                        ⚠
                    </div>

                    <p
                        style={{
                            margin: "0 0 12px",
                            fontSize: "12px",
                            fontWeight: 700,
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "#8F51EA",
                        }}
                    >
                        PixelMart
                    </p>

                    <h1
                        style={{
                            margin: "0 0 12px",
                            fontSize: "32px",
                            fontWeight: 800,
                            color: "#401047",
                        }}
                    >
                        Something went wrong
                    </h1>

                    <p
                        style={{
                            margin: "0 auto",
                            maxWidth: "420px",
                            fontSize: "14px",
                            lineHeight: 1.7,
                            color: "#77718B",
                        }}
                    >
                        An unexpected error occurred while rendering the
                        application. Your data is safe — try again, or
                        return to the homepage.
                    </p>

                    {error?.digest && (
                        <p
                            style={{
                                display: "inline-block",
                                margin: "16px auto 0",
                                padding: "6px 16px",
                                borderRadius: "999px",
                                border: "1px solid #E8CFF0",
                                fontSize: "12px",
                                color: "#A69AAF",
                            }}
                        >
                            Error ID: {error.digest}
                        </p>
                    )}

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                            marginTop: "32px",
                        }}
                    >
                        <button
                            type="button"
                            onClick={handleRetry}
                            style={{
                                padding: "14px 28px",
                                borderRadius: "12px",
                                border: "none",
                                backgroundColor: "#59349A",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            Try Again
                        </button>

                        {/* A plain anchor does a full page load, which is
                            intentional here: it guarantees a fresh document
                            even if the app router itself failed. */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/"
                            style={{
                                padding: "14px 28px",
                                borderRadius: "12px",
                                border: "1px solid #E8CFF0",
                                backgroundColor: "#ffffff",
                                color: "#59349A",
                                fontSize: "14px",
                                fontWeight: 700,
                                textDecoration: "none",
                            }}
                        >
                            Back to Home
                        </a>
                    </div>
                </div>
            </body>
        </html>
    );
}
