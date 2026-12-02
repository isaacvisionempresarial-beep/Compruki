/** IPv4 o IPv6 simple; rechaza basura inyectada en cabeceras. */
export function isPlausibleIp(value: string) {
  const text = value.trim();
  if (!text || text.length > 45 || text.includes(" ")) return false;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(text)) return text.split(".").every((part) => Number.isInteger(Number(part)) && Number(part) >= 0 && Number(part) <= 255);
  return text.includes(":") && /^[0-9a-fA-F:]+$/.test(text);
}
