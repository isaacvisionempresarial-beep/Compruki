function isProductionSite() {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  try {
    const host = new URL(site.includes("://") ? site : `https://${site}`).hostname.toLowerCase();
    return Boolean(host) && host !== "localhost" && host !== "127.0.0.1";
  } catch {
    return false;
  }
}

/**
 * Prod: solo CRON_SECRET por Authorization Bearer.
 * Local/dev: permite fallback a META_WA_VERIFY_TOKEN y ?secret= para pruebas.
 */
export function cronAuthorized(request: Request) {
  const production = isProductionSite();
  const secret = production
    ? process.env.CRON_SECRET?.trim() || ""
    : process.env.CRON_SECRET?.trim() || process.env.META_WA_VERIFY_TOKEN?.trim() || "";
  if (!secret) return false;

  const header = request.headers.get("authorization") || "";
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (bearer && bearer === secret) return true;

  if (production) return false;
  const query = new URL(request.url).searchParams.get("secret")?.trim() || "";
  return Boolean(query) && query === secret;
}
