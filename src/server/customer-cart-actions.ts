"use server";

import { revalidatePath } from "next/cache";
import { assertCustomerSession } from "@/server/customer-auth";
import { loadCustomerCart, mergeCartLines, saveCustomerCart, type CustomerCartLine } from "@/server/customer-cart";
import { parseCustomerCartLines } from "@/server/customer-cart-actions-parse";

export type SyncCartState = { error: string | null; lines: CustomerCartLine[] | null };

/** Al entrar: fusiona localStorage con servidor y devuelve el carrito canónico. */
export async function syncCustomerCartAction(localLinesJson: string): Promise<SyncCartState> {
  const session = await assertCustomerSession();
  if (!session) return { error: null, lines: null };

  let local: CustomerCartLine[] = [];
  try {
    local = parseCustomerCartLines(JSON.parse(localLinesJson));
  } catch {
    local = [];
  }

  const server = await loadCustomerCart(session.user.id);
  const merged = mergeCartLines(server, local);
  const saved = await saveCustomerCart(session.user.id, merged);
  if (saved.error && !saved.skipped) {
    return { error: "No se pudo sincronizar el carrito.", lines: merged };
  }
  revalidatePath("/tienda/carrito");
  return { error: null, lines: merged };
}

export async function persistCustomerCartAction(linesJson: string): Promise<SyncCartState> {
  const session = await assertCustomerSession();
  if (!session) return { error: null, lines: null };

  let lines: CustomerCartLine[] = [];
  try {
    lines = parseCustomerCartLines(JSON.parse(linesJson));
  } catch {
    return { error: "Carrito inválido.", lines: null };
  }

  const saved = await saveCustomerCart(session.user.id, lines);
  if (saved.error && !saved.skipped) {
    return { error: "No se pudo guardar el carrito.", lines };
  }
  return { error: null, lines };
}
