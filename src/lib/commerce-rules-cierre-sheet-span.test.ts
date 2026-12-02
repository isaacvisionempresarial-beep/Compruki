import { describe, expect, it } from "vitest";
import { closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("el cierre para copiar distingue movidos y todo", () => {
    const pending = order({ status: "pendiente_confirmacion", number: "P-2001" });
    const moving = order({ status: "en_preparacion", number: "P-2002", id: "44444444-4444-4444-8444-444444444444" });
    const movedSheet = closeSheetText([moving], "hoy", "movidos");
    for (const text of ["movimientos de hoy", "no lo cobrado en ese día"]) expect(movedSheet).toContain(text);
    const all = closeSheetText([pending, moving], "todo");
    for (const text of ["Cierre · todos los pedidos", "Registrados: $160.000 · 2 pedidos."]) expect(all).toContain(text);
    expect(all).not.toContain("no lo cobrado en ese día");
  });
});
