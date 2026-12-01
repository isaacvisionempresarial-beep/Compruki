import { revalidatePath } from "next/cache";
import { parsePesos } from "@/lib/catalog";
import type { OrderAction } from "@/lib/store-order";

export { campaignSkusFrom, lineEditsFrom } from "@/server/store-actions-shared-parse";

export const ORDER_ACTIONS: OrderAction[] = [
  "confirmar",
  "preparar",
  "despachar",
  "entregar",
  "cobrar",
  "quitar_cobro",
  "incidencia",
  "cancelar",
  "resolver",
  "devolver",
];

export function refreshOrderScreens() {
  revalidatePath("/panel/pedidos");
  revalidatePath("/panel/pedidos/[number]", "page");
  revalidatePath("/panel/sincronizacion");
  revalidatePath("/panel/sincronizacion/[number]", "page");
}

export function readPesos(raw: string, label: string) {
  const trimmed = raw.trim();
  if (!trimmed) return { value: null as number | null, error: null as string | null };
  const value = parsePesos(trimmed);
  if (value === null || value > 5_000_000) {
    return { value: null, error: `Escribe ${label} en pesos, sin centavos, hasta $5.000.000.` };
  }
  return { value, error: null };
}
