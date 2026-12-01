"use server";

import { headers } from "next/headers";
import { AUTH_BURST_ERROR, AUTH_EMAIL_RULE, AUTH_IP_RULE } from "@/lib/public-limits";
import { publicSiteOrigin, siteOrigin as configuredSiteOrigin } from "@/lib/site-url";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export async function authAllowed(email: string) {
  const address = await clientAddress();
  if (!(await takePublicAttempt("cust-auth-ip", address, AUTH_IP_RULE))) return false;
  if (email && !(await takePublicAttempt("cust-auth-email", email, AUTH_EMAIL_RULE))) return false;
  return true;
}

export function safeNext(raw: string | null | undefined) {
  const value = (raw ?? "").trim();
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/panel") || value.startsWith("/ingresar")) {
    return "/tienda";
  }
  return value;
}

export async function siteOrigin() {
  const headerList = await headers();
  return publicSiteOrigin({
    headers: headerList,
    url: `${configuredSiteOrigin()}/`,
  });
}

export { AUTH_BURST_ERROR };