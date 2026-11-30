import { revalidatePath } from "next/cache";
import { campaignSkusInOrder } from "@/lib/campaign";
import { parsePesos } from "@/lib/catalog";
import type { OrderAction } from "@/lib/store-order";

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

export function campaignSkusFrom(value: FormDataEntryValue | null) {
  try {
    const parsed = JSON.parse(String(value ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return campaignSkusInOrder(
      parsed.map((sku) => ({ sku: String(sku ?? "") })),
      parsed.map((sku) => String(sku ?? "")),
    );
  } catch {
    return [];
  }
}

export function lineEditsFrom(value: FormDataEntryValue | null) {
  try {
    const parsed = JSON.parse(String(value ?? "")) as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed.map((item) => {
      const line = item as { sku?: unknown; variant?: unknown; nextVariant?: unknown; quantity?: unknown };
      return {
        sku: String(line.sku ?? ""),
        variant: String(line.variant ?? ""),
        ...(typeof line.nextVariant === "string" ? { nextVariant: line.nextVariant } : {}),
        quantity: Number(line.quantity),
      };
    });
  } catch {
    return null;
  }
}