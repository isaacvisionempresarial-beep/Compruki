export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("57")) return digits.slice(2);
  return digits;
}

export function normalizeOrderNumber(raw: string) {
  const compact = raw.trim().toUpperCase().replace(/[\s-]+/g, "");
  if (/^P\d{4,6}$/.test(compact)) return `P-${compact.slice(1)}`;
  if (/^\d{4,6}$/.test(compact)) return `P-${compact}`;
  return raw.trim().toUpperCase();
}