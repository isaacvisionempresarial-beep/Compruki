export function isProductionSite() {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  try {
    const host = new URL(site.includes("://") ? site : `https://${site}`).hostname.toLowerCase();
    return Boolean(host) && host !== "localhost" && host !== "127.0.0.1";
  } catch { return false; }
}
