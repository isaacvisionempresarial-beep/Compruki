import { describe, it } from "vitest";
import { orderCostCopyNote } from "@/lib/store-order";
import { costoCopyOrders } from "@/lib/commerce-rules-costo-copy-orders";
import { expectText } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha", () => {
  it("orderCostCopyNote cuando faltan cifras", () => {
    const { bare, bareOutside, bareCollected } = costoCopyOrders();
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    expectText(orderCostCopyNote(bare, todayCost), ["Si las anotas, el margen estimado de este pedido hoy no cierra y quedaría en $20.000", "Este pedido ya cuenta"]);
    expectText(orderCostCopyNote(bareOutside, todayCost), ["Si las anotas, este pedido sigue fuera", "El margen estimado y la utilidad no se mueven"], ["ya cuenta"]);
    expectText(orderCostCopyNote(bareCollected, todayCost), ["La utilidad realizada hoy no cierra y quedaría en $20.000", "No es un cobro nuevo"]);
  });
});
