// Middleware
// Imports

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Content

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith("/dashboard")) {
        const response = await fetch("/", {
            method: "POST"
        });

        if (response.status == 401) return NextResponse.redirect(new URL("/auth/refresh", request.url));
    }

    return NextResponse.next();
}

export const config = { 
    runtime: "nodejs",
    matcher: "/:path*" 
}