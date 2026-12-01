import { describe, expect, it } from "vitest";
import { closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("el cierre para copiar distingue movidos y todo", () => {
    const pending = order({ status: "pendiente_confirmacion", number: "P-2001" });
    const moving = order({ status: "en_preparacion", number: "P-2002", id: "44444444-4444-4444-8444-444444444444" });
    const movedSheet = closeSheetText([moving], "hoy", "movidos");
    expect(movedSheet).toContain("movimientos de hoy");
    expect(movedSheet).toContain("no lo cobrado en ese día");
    const all = closeSheetText([pending, moving], "todo");
    expect(all).toContain("Cierre · todos los pedidos");
    expect(all).toContain("Registrados: $160.000 · 2 pedidos.");
    expect(all).not.toContain("no lo cobrado en ese día");
  });
});
