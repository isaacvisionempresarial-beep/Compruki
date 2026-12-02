import { describe, expect, it } from "vitest";
import { closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("el cierre para copiar usa el total guardado y deja fuera el dato del cliente", () => {
    const pending = order({ status: "pendiente_confirmacion", number: "P-2001" });
    const moving = order({ status: "en_preparacion", number: "P-2002", id: "44444444-4444-4444-8444-444444444444" });
    const sheet = closeSheetText([pending, moving], "hoy", "creados");
    for (const text of ["Cierre · pedidos creados hoy", "Registrados: $160.000 · 2 pedidos. P-2002, P-2001.", "Confirmados: $80.000 · 1 pedido. P-2002.", "Cobrados: $0 · 0 pedidos."]) expect(sheet).toContain(text);
    for (const text of ["Margen estimado: $30.000. P-2002.", "Faja (SKU-1)", "no se crea el pedido"]) expect(sheet).toContain(text);
    for (const text of ["3001234567", "secreto-del-cliente", "Calle 10"]) expect(sheet).not.toContain(text);
  });
});
