import { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { redirectKeepingCookies } from "@/proxy-redirect";

export async function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", request.nextUrl.pathname);
  const taggedRequest = new NextRequest(request, { headers });
  const { response, user } = await updateSession(taggedRequest);
  const { pathname } = taggedRequest.nextUrl;
  if (pathname.startsWith("/panel") && !user) return redirectKeepingCookies(taggedRequest, response, "/ingresar");
  if (pathname.startsWith("/tienda/pagar") && !user) {
    return redirectKeepingCookies(taggedRequest, response, "/tienda/cuenta", `?next=${encodeURIComponent("/tienda/pagar")}`);
  }
  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*", "/ingresar", "/tienda/pagar", "/tienda/pagar/:path*"],
};
