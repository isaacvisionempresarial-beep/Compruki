import { order } from "@/lib/commerce-rules-fixtures";

export function skuPreviewOrders() {
  return [
    order({ number: "P-2070", status: "confirmado" }),
    order({ number: "P-2071", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }),
    order({ number: "P-2072", status: "pendiente_confirmacion" }),
    order({
      number: "P-2073", status: "confirmado", total: 90_000,
      lines: [
        { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
        { sku: "OTRO", title: "Otro", unitPrice: 10_000, quantity: 1 },
      ],
    }),
  ];
}
