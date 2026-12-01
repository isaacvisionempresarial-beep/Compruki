import { orderRealizedMargin, type OrderLine, type StoreOrder } from "@/lib/store-order";
import { csv } from "@/lib/commerce-backup-format";

function lineLabel(line: OrderLine) {
  const size = line.variant?.trim() ? `, ${line.variant.trim()}` : "";
  return `${line.quantity} x ${line.title} (${line.sku}${size})`;
}

export function ordersToBackupCsv(orders: StoreOrder[]) {
  const rows = [...orders].sort((left, right) => right.number.localeCompare(left.number, "es"));
  return csv(
    [
      "pedido",
      "estado",
      "cobrado",
      "creado",
      "cliente",
      "celular",
      "cedula",
      "departamento",
      "ciudad",
      "direccion",
      "referencia",
      "productos",
      "total_guardado",
      "flete_anotado",
      "flete_de_devolucion",
      "costo_de_recaudo",
      "utilidad_realizada",
      "numero_anotado",
      "nota_interna",
    ],
    rows.map((order) => {
      const realized = orderRealizedMargin(order);
      return [
        order.number,
        order.status,
        order.collected ? "si" : "no",
        order.createdAt,
        order.customerName,
        order.phone,
        order.document ?? "",
        order.department ?? "",
        order.city,
        order.address,
        order.reference,
        order.lines.map(lineLabel).join("; "),
        order.total,
        order.actualShipping ?? "",
        order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : "",
        order.collectionCost ?? "",
        realized ?? "",
        order.providerRef ?? "",
        order.internalNote ?? "",
      ];
    }),
  );
}
