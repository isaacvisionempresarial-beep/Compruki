import { validSizeName } from "@/lib/catalog";

export { validateDepartment } from "@/lib/order-checkout-validate-department";

export function validateDocument(raw: string) {
  const value = raw.trim();
  if (!value) return { value: "", error: null as string | null };
  if (!/^\d{6,10}$/.test(value)) return { value: null, error: "La cédula son entre 6 y 10 dígitos, sin puntos." };
  return { value, error: null };
}

export function validVariantName(variant: string) {
  const name = variant.trim();
  return !name || validSizeName(name);
}
