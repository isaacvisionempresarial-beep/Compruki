import type { CustomerCartLine } from "@/server/customer-cart-types";

/** Fusiona carrito local con el del servidor (suma cantidades, tope 5). */
export function mergeCartLines(server: CustomerCartLine[], local: CustomerCartLine[]): CustomerCartLine[] {
  const map = new Map<string, CustomerCartLine>();
  for (const line of [...server, ...local]) {
    const key = `${line.sku}\n${line.variant}`;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, { ...line, quantity: Math.min(5, line.quantity) });
      continue;
    }
    map.set(key, {
      ...prev,
      quantity: Math.min(5, prev.quantity + line.quantity),
      ...(line.sizeKind ? { sizeKind: line.sizeKind } : prev.sizeKind ? { sizeKind: prev.sizeKind } : {}),
    });
  }
  return [...map.values()];
}
