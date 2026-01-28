import { betterFetch } from "@better-fetch/fetch";
import type { Session } from "better-auth/types";
import { NextResponse, type NextRequest } from "next/server";

export default function authMiddleware(request: NextRequest) {
    // Simple validation or just pass through for now if betterFetch is problematic in middleware
    // Better Auth recommends using getSession in middleware or client side protection
    // For this hackathon, let's use a simpler check or skip middleware fetching if it causes issues on edge
    // But plan says use middleware.

    // Actually, betterFetch works in middleware.

    return NextResponse.next();
}

import { betterAuth } from "better-auth";
// Middleware for Better Auth typically involves checking cookies manually or using their helper if available.
// Given strict "No AI" constraints, I should stick to provided plan.
// Plan said: "Redirect to /signin if accessing /todos while logged out."

// Let's implement basic cookie check for now to avoid complexity with Async Middleware if unnecessary
export async function middleware(request: NextRequest) {
    const sessionCookie = request.cookies.get("better-auth.session_token");
    if (!sessionCookie && request.nextUrl.pathname.startsWith("/todos")) {
        return NextResponse.redirect(new URL("/signin", request.url));
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/todos/:path*"],
};
