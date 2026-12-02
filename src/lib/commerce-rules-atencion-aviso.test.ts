import { describe, expect, it } from "vitest";
import { attentionQueues, needsBuyerNoteReview } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("cola del aviso del comprador va primero", () => {
    const withNote = order({ status: "pendiente_confirmacion", number: "P-2030", id: "ffffffff-ffff-4fff-8fff-ffffffffffff", buyerNote: "Llamarme después de las 6" });
    expect(needsBuyerNoteReview(withNote)).toBe(true);
    const queues = attentionQueues([withNote], [], true);
    expect(queues[0]?.id).toBe("cola-aviso-comprador");
    expect(queues[0]?.rows[0]?.cta).toBe("Marqué leído");
  });
});
