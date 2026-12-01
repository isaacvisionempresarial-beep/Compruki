import { NextResponse, type NextRequest } from "next/server";

/** Redirige a `pathname` conservando las cookies de sesión que refrescó `updateSession`. */
export function redirectKeepingCookies(request: NextRequest, response: NextResponse, pathname: string, search = "") {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = search;
  const redirect = NextResponse.redirect(url);
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}
