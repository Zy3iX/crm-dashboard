import { NextResponse, NextRequest } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/constants/auth";

const PROTECTED = ["/dashboard"];

function safeFrom(from: unknown, fallback = "/dashboard"): string {
  if (typeof from !== "string") return fallback;
  if (!from.startsWith("/")) return fallback;
  if (from.startsWith("//")) return fallback;
  if (from.startsWith("\\")) return fallback;
  if (from.startsWith("/\\")) return fallback;
  return from;
}

const isUnder = (pathname: string, base: string) => {
  return pathname === base || pathname.startsWith(`${base}/`);
};

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (!PROTECTED.some((p) => isUnder(pathname, p))) return NextResponse.next();
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|woff2?)$).*)",
  ],
};
