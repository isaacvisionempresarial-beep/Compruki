import { normalizeProviderRef } from "@/lib/order-dropi-gates";

export function validateInternalNote(raw: string) {
  const value = raw.trim();
  if (!value) return { value: null as string | null, error: null as string | null };
  if (value.length > 280) return { value: null, error: "La nota interna puede tener hasta 280 caracteres." };
  return { value, error: null };
}

export function validateProviderRef(raw: string) {
  const value = normalizeProviderRef(raw);
  if (!value) return { value: null as string | null, error: "Escribe el número que te dio Dropi." };
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{2,39}$/.test(value)) {
    return { value: null, error: "El número de Dropi usa letras, números y guiones, entre 3 y 40 caracteres." };
  }
  return { value, error: null as string | null };
}
