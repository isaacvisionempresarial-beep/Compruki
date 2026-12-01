import { formatCop } from "@/lib/format";

export function linesFormHelpCopy(input: {
  canManageOrderMoney: boolean;
  quantityInvalid: boolean;
  preview: number;
  orderTotal: number;
  unchanged: boolean;
  marginDraft: number | null;
  currentMargin: number | null;
}) {
  const { canManageOrderMoney, quantityInvalid, preview, orderTotal, unchanged, marginDraft, currentMargin } =
    input;
  return [
    "De 1 a 5 por producto. Ese precio es el guardado en el pedido: la talla, el tamaño y un cambio posterior de la ficha no lo reescriben. No es dinero cobrado. Si tiene tallas o tamaños, eliges uno antes de guardar. Sin eso el botón queda bloqueado y el pedido no se confirma. Sin un cambio el botón queda bloqueado. Para anular el pedido completo, usa Cancelar. Guardar aquí no cambia nada en Dropi.",
    canManageOrderMoney ? "" : " La cantidad y quitar un producto los guarda el propietario. La talla o el tamaño sí.",
    quantityInvalid ? " Vacío, cero o más de 5 no se guarda: el botón queda bloqueado." : "",
    Number.isFinite(preview) && preview !== orderTotal
      ? ` Al guardar, el total de productos queda en ${formatCop(preview)}.`
      : Number.isFinite(preview) && !unchanged
        ? " Al guardar, el total no cambia."
        : "",
    marginDraft !== null && marginDraft !== currentMargin
      ? ` Al guardar, el margen estimado queda en ${formatCop(marginDraft)}. No es dinero cobrado.`
      : !unchanged && preview === orderTotal && marginDraft === currentMargin
        ? " El margen estimado no cambia."
        : "",
  ].join("");
}
