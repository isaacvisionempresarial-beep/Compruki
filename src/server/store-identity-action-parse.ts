import { normalizeCrmPhone } from "@/lib/crm-contacts";

export function parseStoreIdentityForm(formData: FormData): { error: string } | { name: string; tagline: string; whatsapp: string } {
  const name = String(formData.get("name") ?? "").trim().slice(0, 80), tagline = String(formData.get("tagline") ?? "").trim().slice(0, 220);
  const whatsappRaw = String(formData.get("whatsapp") ?? "").trim(), whatsapp = normalizeCrmPhone(whatsappRaw);
  if (name.length < 2) return { error: "El nombre de la tienda debe tener al menos 2 caracteres." };
  if (whatsappRaw && !/^3\d{9}$/.test(whatsapp)) return { error: "El WhatsApp debe ser un celular Colombia de 10 dígitos que empiece en 3." };
  return { name, tagline, whatsapp };
}
