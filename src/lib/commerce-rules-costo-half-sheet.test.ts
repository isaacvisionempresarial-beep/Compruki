import { describe, expect, it } from "vitest";
import {
  attentionSheetText,
  catalogCostSummary,
  adoptCatalogCosts
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("hojas y resumen de copia parcial", () => {
    const bare = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    const halfGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }];
    const half = order({
      status: "entregado",
      collected: true,
      number: "P-2108",
      providerRef: "DP-2108",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
      id: "88888888-8888-4888-8888-888888888888",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const halfAdopted = adoptCatalogCosts(half, halfGuide);
    const halfOutside = order({
      status: "pendiente_confirmacion",
      number: "P-2109",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const quiet = order({
      status: "entregado",
      collected: true,
      number: "P-2035",
      providerRef: "DP-35",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
    });
    const quietSheet = attentionSheetText([quiet], [], true, [], todayCost);
    const savedMix = catalogCostSummary("reemplazar", half, halfAdopted.lines);
    expect(savedMix).toContain("Anotó lo que faltaba y reemplazó lo que ya no coincidía");
    expect(savedMix).toContain("El pedido ya contaba");
    expect(savedMix).toContain("El margen estimado no cerraba y queda en $19.000");
    expect(savedMix).toContain("La utilidad realizada no cerraba y queda en $19.000");
    expect(savedMix).toContain("El total guardado no cambió");
    expect(savedMix).not.toContain("3001234567");
    const savedOutside = catalogCostSummary("reemplazar", halfOutside, adoptCatalogCosts(halfOutside, halfGuide).lines);
    expect(savedOutside).toContain("sigue fuera de la cuenta");
    expect(savedOutside).toContain("no se movieron");
    expect(savedOutside).not.toContain("ya contaba");
    const savedFill = catalogCostSummary("anotar", bare, adoptCatalogCosts(bare, todayCost).lines);
    expect(savedFill).toContain("Anotó el costo, el envío y las comisiones de la ficha.");
    expect(savedFill).toContain("El pedido ya contaba");
    expect(savedFill).toContain("El margen estimado no cerraba y queda en $20.000");
    expect(savedFill).not.toContain("reemplazó lo que ya no coincidía");
    expect(quietSheet).not.toContain("3001234567");
    expect(quietSheet).not.toContain("Calle 10");
    const operatorSheet = attentionSheetText([quiet], [], false, [], todayCost);
    expect(operatorSheet).toContain("Siguiente paso: Ver pedido.");
    expect(operatorSheet).toContain("Lo copia el propietario.");
    expect(operatorSheet).not.toContain("Usar las cifras de hoy");
  });
});
