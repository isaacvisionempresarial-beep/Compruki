import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

/** Cliente Supabase que reescribe la respuesta de redirección con las cookies de sesión. */
export function callbackClient(request: NextRequest, origin: string, nextParam: string) {
  const state = { response: NextResponse.redirect(`${origin}${nextParam}`) };
  const supabase = createServerClient(supabaseUrl(), supabaseAnonKey(), {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        state.response = NextResponse.redirect(`${origin}${nextParam}`);
        cookiesToSet.forEach(({ name, value, options }) => state.response.cookies.set(name, value, options));
      },
    },
  });
  return { supabase, state };
}
