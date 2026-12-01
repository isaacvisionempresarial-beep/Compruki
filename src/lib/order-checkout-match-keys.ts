export const samePlace = (value: string) => value.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");

export function lineKey(lines: Array<{ sku: string; quantity: number; variant?: string }>) {
  const key = (line: (typeof lines)[number]) => `${line.sku.trim().toUpperCase()}|${(line.variant ?? "").trim().toLocaleLowerCase("es")}|${line.quantity}`;
  return lines.map(key).sort().join(";");
}
