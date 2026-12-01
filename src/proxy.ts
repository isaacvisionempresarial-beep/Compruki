import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { redirectKeepingCookies } from "@/proxy-redirect";

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/panel") && !user) return redirectKeepingCookies(request, response, "/ingresar");

  // Checkout exige sesión; el destino final (panel vs comprador) lo resuelve /tienda/cuenta.
  if (pathname.startsWith("/tienda/pagar") && !user) {
    return redirectKeepingCookies(request, response, "/tienda/cuenta", `?next=${encodeURIComponent("/tienda/pagar")}`);
  }

  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*", "/ingresar", "/tienda/pagar", "/tienda/pagar/:path*"],
};
