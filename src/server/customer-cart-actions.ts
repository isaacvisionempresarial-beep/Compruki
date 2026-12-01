"use server";

import { revalidatePath } from "next/cache";
import { assertCustomerSession } from "@/server/customer-auth";
import { mergeAndSaveCart, persistCart, type CartSyncState } from "@/server/customer-cart-actions-sync";

export type SyncCartState = CartSyncState;

/** Al entrar: fusiona localStorage con servidor y devuelve el carrito canónico. */
export async function syncCustomerCartAction(localLinesJson: string): Promise<SyncCartState> {
  const session = await assertCustomerSession(); if (!session) return { error: null, lines: null };
  const state = await mergeAndSaveCart(session.user.id, localLinesJson);
  if (!state.error) revalidatePath("/tienda/carrito");
  return state;
}

export async function persistCustomerCartAction(linesJson: string): Promise<SyncCartState> {
  const session = await assertCustomerSession();
  return session ? persistCart(session.user.id, linesJson) : { error: null, lines: null };
}
