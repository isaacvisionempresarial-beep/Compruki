export function parsePesos(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return null;
  const value = Number(digits);
  if (!Number.isSafeInteger(value)) return null;
  return value;
}

export function parseVariants(raw: string) {
  return raw
    .split(/\n|,/)
    .map((part) => part.trim().replace(/\s+/g, " "))
    .filter(Boolean);
}