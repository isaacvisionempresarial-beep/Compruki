import { describe, expect, it } from "vitest";
import { orderStatusQuickReply } from "@/lib/inbox-quick-replies";

describe("orderStatusQuickReply", () => {
  it("arma el borrador con pedido y estado", () => {
    expect(orderStatusQuickReply({ number: "P-100", statusLabel: "Confirmado" }, "Ana Pérez")).toBe("Hola Ana, tu pedido P-100 está en: Confirmado. ¿Te ayudo con algo más?");
  });
});
