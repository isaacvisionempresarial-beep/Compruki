import { NextResponse, type NextRequest } from "next/server";

/** Expone la ruta al layout del panel para validar menús por rol. */
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/panel", "/panel/:path*"] };