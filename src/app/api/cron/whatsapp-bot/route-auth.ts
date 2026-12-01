import { isProductionSite } from "@/app/api/cron/whatsapp-bot/route-auth-site";

/** Prod: solo CRON_SECRET por Authorization Bearer. Local/dev: fallback a META_WA_VERIFY_TOKEN y ?secret= para pruebas. */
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
