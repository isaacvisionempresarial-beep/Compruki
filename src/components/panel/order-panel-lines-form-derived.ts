import { type SizeKind } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { orderMargin, type StoreOrder } from "@/lib/store-order";
import { linesFormSizeHold } from "@/components/panel/order-panel-lines-form-item";
import type { OrderableProduct } from "@/server/catalog-store";

export type LinesFormLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: string;
  variant?: string;
  sourceVariant: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export function linesFormDerived(
  order: StoreOrder,
  lines: LinesFormLine[],
  products: OrderableProduct[],
  canManageOrderMoney: boolean,
  signature: string,
) {
  const preview = lines.reduce((sum, line) => {
    const quantity = Number(line.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) return Number.NaN;
    return sum + line.unitPrice * quantity;
  }, 0);
  const sizeHold = linesFormSizeHold(lines, products);
  const draftSignature = lines
    .map((line) => `${line.sku}:${line.variant ?? ""}:${line.sizeKind ?? ""}:${line.quantity}`)
    .join("|");
  const unchanged = draftSignature === signature;
  const moneyTouched =
    lines.length !== order.lines.length ||
    lines.some((line) => {
      const previous = order.lines.find((item) => item.sku === line.sku && (item.variant ?? "") === line.sourceVariant);
      return previous !== undefined && String(previous.quantity) !== line.quantity.trim();
    });
  const canSave = !sizeHold && !unchanged && Number.isFinite(preview) && (canManageOrderMoney || !moneyTouched);
  const quantityInvalid = !Number.isFinite(preview);
  const draftLines = Number.isFinite(preview)
    ? lines.map((line) => ({
        sku: line.sku,
        title: line.title,
        unitPrice: line.unitPrice,
        quantity: Number(line.quantity),
        variant: line.variant,
        ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
        ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
        ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
        ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
      }))
    : null;
  const marginDraft = draftLines && !sizeHold ? orderMargin({ lines: draftLines }) : null;
  const currentMargin = orderMargin(order);

  const helpCopy =
    [
      "De 1 a 5 por producto. Ese precio es el guardado en el pedido: la talla, el tamaño y un cambio posterior de la ficha no lo reescriben. No es dinero cobrado. Si tiene tallas o tamaños, eliges uno antes de guardar. Sin eso el botón queda bloqueado y el pedido no se confirma. Sin un cambio el botón queda bloqueado. Para anular el pedido completo, usa Cancelar. Guardar aquí no cambia nada en Dropi.",
      canManageOrderMoney ? "" : " La cantidad y quitar un producto los guarda el propietario. La talla o el tamaño sí.",
      quantityInvalid ? " Vacío, cero o más de 5 no se guarda: el botón queda bloqueado." : "",
      Number.isFinite(preview) && preview !== order.total
        ? ` Al guardar, el total de productos queda en ${formatCop(preview)}.`
        : Number.isFinite(preview) && !unchanged
          ? " Al guardar, el total no cambia."
          : "",
      marginDraft !== null && marginDraft !== currentMargin
        ? ` Al guardar, el margen estimado queda en ${formatCop(marginDraft)}. No es dinero cobrado.`
        : !unchanged && preview === order.total && marginDraft === currentMargin
          ? " El margen estimado no cambia."
          : "",
    ].join("");

  return { preview, sizeHold, unchanged, canSave, quantityInvalid, helpCopy };
}