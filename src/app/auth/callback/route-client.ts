import { createServerClient } from "@supabase/ssr"; import { NextResponse, type NextRequest } from "next/server";
import { callbackCookies } from "@/app/auth/callback/route-client-cookies";
import { supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";
/** Cliente Supabase que reescribe la respuesta de redirección con las cookies de sesión. */
export function callbackClient(request: NextRequest, origin: string, nextParam: string) {
  const url = `${origin}${nextParam}`;
  const state = { response: NextResponse.redirect(url) };
  const supabase = createServerClient(supabaseUrl(), supabaseAnonKey(), { cookies: callbackCookies(request, state, url) });
  return { supabase, state }; }
