import { isPrivateHost } from "@/lib/site-url-private";
export function configuredPublicOrigin() { const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim(); if (!configured) return null; try { const url = new URL(configured.includes("://") ? configured : `https://${configured}`); if (!isPrivateHost(url.hostname)) return url.origin; } catch { } return null; }
