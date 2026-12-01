import { isPrivateHost } from "@/lib/site-url-private";

/** Origen configurado por env, o null si falta o es un host interno. */
export function configuredPublicOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (!configured) return null;
  try {
    const url = new URL(configured.includes("://") ? configured : `https://${configured}`);
    if (!isPrivateHost(url.hostname)) return url.origin;
  } catch {
    /* caer a headers */
  }
  return null;
}
