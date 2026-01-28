import { betterFetch } from "@better-fetch/fetch";
import type { Session } from "better-auth/types";
import { NextResponse, type NextRequest } from "next/server";

export default function authMiddleware(request: NextRequest) {
    return NextResponse.next();
}

import { betterAuth } from "better-auth";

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
