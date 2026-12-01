import { describe, expect, it } from "vitest";
import { closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("el cierre para copiar usa el total guardado y deja fuera el dato del cliente", () => {
    const pending = order({ status: "pendiente_confirmacion", number: "P-2001" });
    const moving = order({
      status: "en_preparacion",
      number: "P-2002",
      id: "44444444-4444-4444-8444-444444444444",
    });
    const sheet = closeSheetText([pending, moving], "hoy", "creados");
    expect(sheet).toContain("Cierre · pedidos creados hoy");
    expect(sheet).toContain("Registrados: $160.000 · 2 pedidos. P-2002, P-2001.");
    expect(sheet).toContain("Confirmados: $80.000 · 1 pedido. P-2002.");
    expect(sheet).toContain("Cobrados: $0 · 0 pedidos.");
    expect(sheet).toContain("Margen estimado: $30.000. P-2002.");
    expect(sheet).toContain("Faja (SKU-1)");
    expect(sheet).toContain("no se crea el pedido");
    expect(sheet).not.toContain("3001234567");
    expect(sheet).not.toContain("secreto-del-cliente");
    expect(sheet).not.toContain("Calle 10");
    const movedSheet = closeSheetText([moving], "hoy", "movidos");
    expect(movedSheet).toContain("movimientos de hoy");
    expect(movedSheet).toContain("no lo cobrado en ese día");
    const all = closeSheetText([pending, moving], "todo");
    expect(all).toContain("Cierre · todos los pedidos");
    expect(all).toContain("Registrados: $160.000 · 2 pedidos.");
    expect(all).not.toContain("no lo cobrado en ese día");
  });
});
