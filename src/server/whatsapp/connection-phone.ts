export { formatBusinessPhoneLabel, resolveBusinessPhoneLabel } from "@/server/whatsapp/connection-phone-label";

/** Solo dígitos; Colombia 10 dígitos → 57… */
export function normalizeWaPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  if (digits.length === 10 && digits.startsWith("3")) return `57${digits}`;
  return digits;
}
