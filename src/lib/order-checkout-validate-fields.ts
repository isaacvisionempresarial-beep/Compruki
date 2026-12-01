import { validSizeName } from "@/lib/catalog";

export function validateDocument(raw: string) {
  const value = raw.trim();
  if (!value) return { value: "", error: null as string | null };
  if (!/^\d{6,10}$/.test(value)) {
    return { value: null, error: "La cédula son entre 6 y 10 dígitos, sin puntos." };
  }
  return { value, error: null };
}

export function validateDepartment(raw: string, required: boolean) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return required ? "Escribe el departamento." : null;
  if (value.length < 2 || value.length > 40) return "El departamento tiene entre 2 y 40 caracteres.";
  return null;
}

export function validVariantName(variant: string) {
  const name = variant.trim();
  if (!name) return true;
  return validSizeName(name);
}
