/** Edición de líneas y notas internas / Dropi. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { listOrderActions } from "@/lib/order-actions";
import { canEditLines } from "@/lib/order-edit-gates";
import { normalizeProviderRef } from "@/lib/order-dropi-gates";
import { confirmSizeError, type SizeGuide } from "@/lib/order-size";

export type EditableLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type LineEdit = {
  sku: string;
  variant: string;
  nextVariant?: string;
  quantity: number;
};

export type SizeCatalog = {
  variants: string[];
  sizeKind?: SizeKind;
};

export function samePhoneMatches<T extends { id: string; phone: string; number: string }>(
  order: { id: string; phone: string },
  orders: T[],
) {
  return orders
    .filter((item) => item.id !== order.id && item.phone === order.phone)
    .sort((a, b) => b.number.localeCompare(a.number, "es"));
}

export function validateLineEdits(
  order: { status: OrderStatus; lines: EditableLine[] },
  drafts: LineEdit[],
  findProduct: (sku: string) => SizeCatalog | null = () => null,
) {
  if (!canEditLines(order)) {
    return { lines: null, error: "Las cantidades solo se corrigen mientras el pedido está pendiente de confirmación." };
  }
  if (drafts.length === 0) return { lines: null, error: "Para anular el pedido usa Cancelar." };
  if (drafts.length > order.lines.length) return { lines: null, error: "No se pueden agregar productos desde aquí." };

  const used = new Set<number>();
  const lines: EditableLine[] = [];
  for (const draft of drafts) {
    if (!Number.isInteger(draft.quantity) || draft.quantity < 1 || draft.quantity > 5) {
      return { lines: null, error: "Cada producto puede pedirse de 1 a 5 unidades." };
    }
    const variant = draft.variant.trim();
    const nextVariant = (draft.nextVariant ?? draft.variant).trim();
    const index = order.lines.findIndex(
      (line, position) => !used.has(position) && line.sku === draft.sku.trim() && (line.variant ?? "") === variant,
    );
    if (index < 0) return { lines: null, error: "Un producto del pedido ya no coincide." };
    used.add(index);
    const current = order.lines[index];
    const product = findProduct(current.sku);
    if (product?.sizeKind && product.variants.length > 0 && !variantFits(product.variants, nextVariant)) {
      return {
        lines: null,
        error: product.sizeKind === "tamano" ? "Elige el tamaño antes de guardar." : "Elige la talla antes de guardar.",
      };
    }
    if (nextVariant === variant) {
      lines.push({ ...current, quantity: draft.quantity });
      continue;
    }
    if (!product?.sizeKind || product.variants.length === 0) {
      return { lines: null, error: "Ese producto no tiene tallas ni tamaños." };
    }
    lines.push({ ...current, quantity: draft.quantity, variant: nextVariant, sizeKind: product.sizeKind });
  }
  const seen = new Set<string>();
  for (const line of lines) {
    const key = `${line.sku}\n${line.variant ?? ""}`;
    if (seen.has(key)) {
      return {
        lines: null,
        error:
          line.sizeKind === "tamano"
            ? "Ese tamaño ya está en el pedido. Cambia la cantidad."
            : line.sizeKind === "talla"
              ? "Esa talla ya está en el pedido. Cambia la cantidad."
              : "Ese producto ya está en el pedido. Cambia la cantidad.",
      };
    }
    seen.add(key);
  }
  return { lines, error: null as string | null };
}

export function validateInternalNote(raw: string) {
  const value = raw.trim();
  if (!value) return { value: null as string | null, error: null as string | null };
  if (value.length > 280) return { value: null, error: "La nota interna puede tener hasta 280 caracteres." };
  return { value, error: null };
}

export function validateProviderRef(raw: string) {
  const value = normalizeProviderRef(raw);
  if (!value) return { value: null as string | null, error: "Escribe el número que te dio Dropi." };
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{2,39}$/.test(value)) {
    return { value: null, error: "El número de Dropi usa letras, números y guiones, entre 3 y 40 caracteres." };
  }
  return { value, error: null as string | null };
}

export function actionsFor(
  order: { status: OrderStatus; collected: boolean; providerRef?: string; customerReason?: string; lines: EditableLine[] },
  guides: SizeGuide[] = [],
) {
  return listOrderActions(order, { blockConfirm: Boolean(confirmSizeError(order, guides)) });
}
