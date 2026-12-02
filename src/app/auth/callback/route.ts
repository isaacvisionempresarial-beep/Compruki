import { NextResponse, type NextRequest } from "next/server";
import { publicSiteOrigin } from "@/lib/site-url";
import { callbackClient } from "@/app/auth/callback/route-client";
import { finishAuthCallback } from "@/app/auth/callback/route-redirect";
import { safeNext } from "@/app/auth/callback/route-safe-next";
/** Intercambia el código OAuth / recovery y enruta panel vs comprador. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url), origin = publicSiteOrigin(request), code = searchParams.get("code"), nextParam = safeNext(searchParams.get("next"));
  if (!code) return NextResponse.redirect(`${origin}/tienda/cuenta?error=enlace`);
  const { supabase, state } = callbackClient(request, origin, nextParam);
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return NextResponse.redirect(`${origin}${nextParam.startsWith("/ingresar") || nextParam.includes("nueva-clave") ? "/ingresar" : "/tienda/cuenta"}?error=enlace`);
  return finishAuthCallback(data.user, origin, nextParam, state.response);
}
