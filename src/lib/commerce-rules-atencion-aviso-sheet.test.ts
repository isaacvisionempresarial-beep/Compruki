import { describe, expect, it } from "vitest";
import { attentionQueues, attentionSheetText, needsBuyerNoteReview } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("hoja del aviso del comprador y se marca leído", () => {
    const withNote = order({ status: "pendiente_confirmacion", number: "P-2030", id: "ffffffff-ffff-4fff-8fff-ffffffffffff", buyerNote: "Llamarme después de las 6" });
    const sheet = attentionSheetText([withNote], [], true);
    for (const text of ["Aviso del comprador (1)", "Llamarme después de las 6", "Siguiente paso: Marqué leído."]) expect(sheet).toContain(text);
    const seen = order({ ...withNote, buyerNoteSeenAt: "2026-11-24T18:00:00.000Z" });
    expect(needsBuyerNoteReview(seen)).toBe(false);
    expect(attentionQueues([seen], [], true).some((queue) => queue.id === "cola-aviso-comprador")).toBe(false);
  });
});
