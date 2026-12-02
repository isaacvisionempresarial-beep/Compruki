export function parseQuantityInput(raw: string): number {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return 1;
  return Math.min(5, Math.max(1, Number(digits.slice(-1)) || 1));
}
