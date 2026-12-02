import { isPrivateHost } from "@/lib/site-url-private";
import { siteOrigin } from "@/lib/site-url-origin";
import { configuredPublicOrigin } from "@/lib/site-url-configured";
export function publicSiteOrigin(request: { headers: Headers; url: string; }) { const configured = configuredPublicOrigin(); if (configured) return configured; const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(",")[0]?.trim(); const proto = (request.headers.get("x-forwarded-proto") ?? "https").split(",")[0]?.trim() || "https"; if (host && !isPrivateHost(host)) return `${proto}://${host}`; try { const url = new URL(request.url); if (!isPrivateHost(url.hostname)) return url.origin; } catch { } return siteOrigin(); }
