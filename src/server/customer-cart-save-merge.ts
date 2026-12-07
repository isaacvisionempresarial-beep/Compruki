import type { CustomerCartLine } from "@/server/customer-cart-types";

const CART_QTY_CAP = 5;

function lineKey(line: CustomerCartLine) {
  return `${line.sku}\n${line.variant}`;
}

function cappedQty(quantity: number) {
  return Math.min(CART_QTY_CAP, Math.max(0, Math.floor(quantity)));
}

/**
 * Une carrito de cuenta + localStorage.
 * El local pisa cantidades de la misma línea (evita sumar otra vez en cada refresh).
 * Líneas que solo están en servidor se conservan (p. ej. otro dispositivo).
 */
export function mergeCartLines(
  server: CustomerCartLine[],
  local: CustomerCartLine[],
): CustomerCartLine[] {
  const map = new Map<string, CustomerCartLine>();
  const put = (line: CustomerCartLine) => {
    const key = lineKey(line);
    const prev = map.get(key);
    map.set(key, {
      sku: line.sku,
      variant: line.variant,
      quantity: cappedQty(line.quantity),
      ...(line.sizeKind
        ? { sizeKind: line.sizeKind }
        : prev?.sizeKind
          ? { sizeKind: prev.sizeKind }
          : {}),
    });
  };
  for (const line of server) put(line);
  for (const line of local) put(line);
  return [...map.values()];
}
