import { loadCustomerCart, mergeCartLines, saveCustomerCart, type CustomerCartLine } from "@/server/customer-cart";
import { parseCustomerCartLines } from "@/server/customer-cart-actions-parse";

export type CartSyncState = { error: string | null; lines: CustomerCartLine[] | null };

export async function mergeAndSaveCart(userId: string, localLinesJson: string): Promise<CartSyncState> {
  let local: CustomerCartLine[] = [];
  try { local = parseCustomerCartLines(JSON.parse(localLinesJson)); } catch { local = []; }
  const merged = mergeCartLines(await loadCustomerCart(userId), local);
  const saved = await saveCustomerCart(userId, merged);
  if (saved.error && !saved.skipped) return { error: "No se pudo sincronizar el carrito.", lines: merged };
  return { error: null, lines: merged };
}

export async function persistCart(userId: string, linesJson: string): Promise<CartSyncState> {
  let lines: CustomerCartLine[];
  try { lines = parseCustomerCartLines(JSON.parse(linesJson)); } catch { return { error: "Carrito inválido.", lines: null }; }
  const saved = await saveCustomerCart(userId, lines);
  return saved.error && !saved.skipped ? { error: "No se pudo guardar el carrito.", lines } : { error: null, lines };
}
