import { isPrivateHost } from "@/lib/site-url-private";
import { siteOrigin } from "@/lib/site-url-origin";

/**
 * Origen público para redirects (OAuth, mails).
 * Prefiere env; si falta o es localhost, usa x-forwarded-*; nunca redirige a host interno.
 */
export function publicSiteOrigin(request: { headers: Headers; url: string }) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (configured) {
    try {
      const url = new URL(configured.includes("://") ? configured : `https://${configured}`);
      if (!isPrivateHost(url.hostname)) return url.origin;
    } catch {
      /* caer a headers */
    }
  }

  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    ?.trim();
  const proto = (request.headers.get("x-forwarded-proto") ?? "https").split(",")[0]?.trim() || "https";
  if (host && !isPrivateHost(host)) return `${proto}://${host}`;

  try {
    const url = new URL(request.url);
    if (!isPrivateHost(url.hostname)) return url.origin;
  } catch {
    /* ignore */
  }

  return siteOrigin();
}
