import { NextResponse } from "next/server";

export function middleware(request) {
    // TEMPORARY BYPASS FOR DEBUGGING FETCH ERRORS
    return NextResponse.next();

    /* Original middleware code commented out
    const path = request.nextUrl.pathname;
    ...
    */
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/api/admin/:path*",
    ],
};
