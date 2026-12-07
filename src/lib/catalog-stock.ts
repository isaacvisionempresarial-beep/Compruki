/** Tope duro de unidades por línea / SKU en carrito y checkout. */
export const CART_QTY_HARD_MAX = 5;

/** Stock manual > 0 se controla; 0 o inválido = sin tope de inventario (solo el tope duro). */
export function trackedManualStock(stock: number | null | undefined): number | null {
  const n = Math.floor(Number(stock));
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(999999, n);
}

export function maxOrderQtyForStock(stock: number | null | undefined): number {
  const tracked = trackedManualStock(stock);
  return tracked == null ? CART_QTY_HARD_MAX : Math.min(CART_QTY_HARD_MAX, tracked);
}

export function quantityBySku(
  lines: Array<{ sku: string; quantity: number }>,
  sku: string,
): number {
  const key = sku.trim().toUpperCase();
  return lines
    .filter((line) => line.sku.trim().toUpperCase() === key)
    .reduce((sum, line) => sum + Math.max(0, Math.floor(line.quantity) || 0), 0);
}
