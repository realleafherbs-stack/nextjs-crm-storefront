import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete("x-body-class");

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  const privateBusinessPage = ["/business/catalog", "/business/cart", "/business/checkout", "/business/account"].some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (pathname.startsWith("/api/business/") || privateBusinessPage) {
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
