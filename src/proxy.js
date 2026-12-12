import { NextResponse } from "next/server";

const PROTECTED_PATHS = ["/dashboard", "/employees", "/profile"];

export function proxy(request) {
    const { pathname } = request.nextUrl;
    const isProtected = PROTECTED_PATHS.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`)
    );

    if (!isProtected) {
        return NextResponse.next();
    }

    const isAuthenticated = request.cookies.get("ems_auth")?.value === "1";

    if (!isAuthenticated) {
        const loginUrl = new URL("/login", request.url);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/employees/:path*", "/profile"],
};