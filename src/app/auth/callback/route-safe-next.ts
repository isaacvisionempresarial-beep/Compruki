export function safeNext(raw: string | null) {
  const value = (raw ?? "").trim();
  if (!value.startsWith("/") || value.startsWith("//")) return "/tienda";
  return value;
}
