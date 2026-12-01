export { siteOrigin } from "@/lib/site-url-origin";
export { publicSiteOrigin } from "@/lib/site-url-public";
import { siteOrigin } from "@/lib/site-url-origin";

export function siteUrl(path = "/") {
  const base = siteOrigin();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
