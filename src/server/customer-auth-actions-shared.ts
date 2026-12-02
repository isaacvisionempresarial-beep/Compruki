"use server";
import { headers } from "next/headers";
import { AUTH_BURST_ERROR } from "@/lib/public-limits";
import { publicSiteOrigin, siteOrigin as configuredSiteOrigin } from "@/lib/site-url";
import { takeCustomerAuthAttempts } from "@/server/customer-auth-attempts";
export async function authAllowed(email: string) { return takeCustomerAuthAttempts(email); }
export function safeNext(raw: string | null | undefined) {
  const value = (raw ?? "").trim();
  const unsafe = !value.startsWith("/") || value.startsWith("//") || value.startsWith("/panel") || value.startsWith("/ingresar");
  return unsafe ? "/tienda" : value;
}
export async function siteOrigin() { return publicSiteOrigin({ headers: await headers(), url: `${configuredSiteOrigin()}/` }); }
export { AUTH_BURST_ERROR };
