import { describe, expect, it } from "vitest";
import { attentionQueues, attentionSheetText, needsBuyerNoteReview } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("cola del aviso del comprador va primero y se marca leído", () => {
    const withNote = order({
      status: "pendiente_confirmacion",
      number: "P-2030",
      id: "ffffffff-ffff-4fff-8fff-ffffffffffff",
      buyerNote: "Llamarme después de las 6",
    });
    expect(needsBuyerNoteReview(withNote)).toBe(true);
    const queues = attentionQueues([withNote], [], true);
    expect(queues[0]?.id).toBe("cola-aviso-comprador");
    expect(queues[0]?.rows[0]?.cta).toBe("Marqué leído");
    const sheet = attentionSheetText([withNote], [], true);
    expect(sheet).toContain("Aviso del comprador (1)");
    expect(sheet).toContain("Llamarme después de las 6");
    expect(sheet).toContain("Siguiente paso: Marqué leído.");

    const seen = order({ ...withNote, buyerNoteSeenAt: "2026-11-24T18:00:00.000Z" });
    expect(needsBuyerNoteReview(seen)).toBe(false);
    expect(attentionQueues([seen], [], true).some((queue) => queue.id === "cola-aviso-comprador")).toBe(false);
  });
});
