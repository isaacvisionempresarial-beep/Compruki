import { readWhatsAppConnection } from "@/server/whatsapp/connection-read";

/** Solo dígitos; Colombia 10 dígitos → 57… */
export function normalizeWaPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  if (digits.length === 10 && digits.startsWith("3")) return `57${digits}`;
  return digits;
}

/** Etiqueta legible del WhatsApp Business (ej. "301 123 4236") para avisos al operador. */
export function formatBusinessPhoneLabel(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const local =
    digits.length === 12 && digits.startsWith("57")
      ? digits.slice(2)
      : digits.length === 10 && digits.startsWith("3")
        ? digits
        : "";
  if (local.length === 10) {
    return `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  return raw.trim();
}

/** Número del tenant para «pídele un hola al …»; vacío si aún no está verificado. */
export async function resolveBusinessPhoneLabel(tenantId?: string): Promise<string> {
  const connection = await readWhatsAppConnection(tenantId).catch(() => null);
  const fromWa = connection?.displayPhoneNumber
    ? formatBusinessPhoneLabel(connection.displayPhoneNumber)
    : "";
  if (fromWa) return fromWa;
  try {
    const { getStoreIdentity } = await import("@/server/store-identity");
    const identity = await getStoreIdentity();
    return identity.whatsapp ? formatBusinessPhoneLabel(identity.whatsapp) : "";
  } catch {
    return "";
  }
}