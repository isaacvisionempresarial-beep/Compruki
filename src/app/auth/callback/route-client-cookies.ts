import type { CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
export function callbackCookies(request: NextRequest, state: { response: NextResponse }, url: string) {
  return {
    getAll: () => request.cookies.getAll(),
    setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
      cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
      state.response = NextResponse.redirect(url);
      cookiesToSet.forEach(({ name, value, options }) => state.response.cookies.set(name, value, options));
    },
  };
}
