import { closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export function resultCloseSheets() {
  const confirmed = order({ status: "confirmado", number: "P-2034" });
  const otherCost = order({
    status: "confirmado",
    number: "P-2038",
    id: "77777777-7777-4777-8777-777777777777",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }],
  });
  const costGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
  return {
    mixedClose: closeSheetText([confirmed, otherCost], "hoy", "creados", [], [], costGuide),
    productClose: closeSheetText([confirmed], "hoy", "creados", [], [{ sku: "SKU-1", price: 90_000 }]),
    samePriceClose: closeSheetText([confirmed], "hoy", "creados", [], [{ sku: "SKU-1", price: 80_000 }]),
    productCost: closeSheetText([confirmed], "hoy", "creados", [], [], costGuide),
    outsideClose: closeSheetText(
      [confirmed],
      "hoy",
      "creados",
      [],
      [],
      costGuide,
      [order({ number: "P-2082", status: "confirmado" }), order({ number: "P-2083", status: "pendiente_confirmacion" })],
    ),
    todoClose: closeSheetText([confirmed], "todo", "creados", [], [], costGuide),
  };
}
