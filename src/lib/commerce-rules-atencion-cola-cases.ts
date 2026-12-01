import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export function atencionColaSheets() {
  const ready = order({ status: "pendiente_confirmacion", number: "P-2001" });
  const held = order({
    status: "pendiente_confirmacion",
    number: "P-2003",
    id: "55555555-5555-4555-8555-555555555555",
    lines: [
      {
        sku: "SKU-1",
        title: "Faja",
        unitPrice: 80_000,
        quantity: 1,
        variant: "",
        unitCost: 40_000,
        unitShipping: 8_000,
        unitCommissions: 2_000,
      },
    ],
  });
  const preparing = order({
    status: "en_preparacion",
    number: "P-2010",
    id: "66666666-6666-4666-8666-666666666666",
    providerRef: "DP-10",
  });
  return {
    sheet: attentionSheetText([ready], [], true),
    heldSheet: attentionSheetText([held], [{ sku: "SKU-1", variants: ["M"], sizeKind: "talla" }], false),
    preparingSheet: attentionSheetText([preparing], [], true),
  };
}
