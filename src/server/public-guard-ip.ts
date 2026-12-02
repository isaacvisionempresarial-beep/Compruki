import { headers } from "next/headers";
import { isPlausibleIp } from "@/server/public-guard-ip-valid";
export { isPlausibleIp };
/** IP del cliente para rate limit: prefiere x-real-ip (lo fija el edge) y, si no, el último hop de x-forwarded-for; el primer valor es spoofable. */
export function resolveClientAddress(forwardedFor: string | null, realIp: string | null) {
  const real = realIp?.trim() ?? ""; if (real && isPlausibleIp(real)) return real;
  const parts = (forwardedFor ?? "").split(",").map((part) => part.trim()).filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i -= 1) if (isPlausibleIp(parts[i]!)) return parts[i]!;
  return "sin-ip";
}
export async function clientAddress() { const headerList = await headers(); return resolveClientAddress(headerList.get("x-forwarded-for"), headerList.get("x-real-ip")); }
