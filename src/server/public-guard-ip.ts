import { headers } from "next/headers";

/** IPv4 o IPv6 simple; rechaza basura inyectada en cabeceras. */
export function isPlausibleIp(value: string) {
  const text = value.trim();
  if (!text || text.length > 45) return false;
  if (text.includes(" ")) return false;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(text)) {
    return text.split(".").every((part) => {
      const n = Number(part);
      return Number.isInteger(n) && n >= 0 && n <= 255;
    });
  }
  if (text.includes(":") && /^[0-9a-fA-F:]+$/.test(text)) return true;
  return false;
}

/**
 * IP del cliente para rate limit.
 * Prefiere x-real-ip (suele fijarlo el edge) y, si no, el último hop de
 * x-forwarded-for (el que añade el proxy cercano). El primer valor es spoofable.
 */
export function resolveClientAddress(forwardedFor: string | null, realIp: string | null) {
  const real = realIp?.trim() ?? "";
  if (real && isPlausibleIp(real)) return real;

  const parts = (forwardedFor ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i -= 1) {
    const candidate = parts[i]!;
    if (isPlausibleIp(candidate)) return candidate;
  }
  return "sin-ip";
}

export async function clientAddress() {
  const headerList = await headers();
  return resolveClientAddress(headerList.get("x-forwarded-for"), headerList.get("x-real-ip"));
}
