import { loadCustomerCart, mergeCartLines, saveCustomerCart, type CustomerCartLine } from "@/server/customer-cart";
import { parseCustomerCartLines } from "@/server/customer-cart-actions-parse";

export type CartSyncState = { error: string | null; lines: CustomerCartLine[] | null };

const parseLines = (json: string): CustomerCartLine[] | null => { try { return parseCustomerCartLines(JSON.parse(json)); } catch { return null; } };

export async function mergeAndSaveCart(userId: string, localLinesJson: string): Promise<CartSyncState> {
  const merged = mergeCartLines(await loadCustomerCart(userId), parseLines(localLinesJson) ?? []), saved = await saveCustomerCart(userId, merged);
  return saved.error && !saved.skipped ? { error: "No se pudo sincronizar el carrito.", lines: merged } : { error: null, lines: merged };
}

export async function persistCart(userId: string, linesJson: string): Promise<CartSyncState> {
  const lines = parseLines(linesJson); if (!lines) return { error: "Carrito inválido.", lines: null };
  const saved = await saveCustomerCart(userId, lines);
  return saved.error && !saved.skipped ? { error: "No se pudo guardar el carrito.", lines } : { error: null, lines };
}
