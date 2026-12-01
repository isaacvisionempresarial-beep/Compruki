import { describe, expect, it } from "vitest";
import { buildInboxReplyTemplate } from "@/server/agent-inbox-draft";
import { msg } from "@/server/agent-inbox-draft-test-msg";

describe("buildInboxReplyTemplate", () => {
  it("usa pedido cuando hay chip", () => {
    const draft = buildInboxReplyTemplate({
      contactName: "María López",
      messages: [msg({ direction: "inbound", body: "Hola" })],
      orders: [{ number: "P-100", statusLabel: "Confirmado", totalLabel: "$50.000" }],
    });
    expect(draft.via).toBe("plantilla");
    expect(draft.text).toContain("María");
    expect(draft.text).toContain("P-100");
    expect(draft.text).toContain("Confirmado");
  });

  it("omite nombre si es solo teléfono", () => {
    const draft = buildInboxReplyTemplate({
      contactName: "573001112233",
      messages: [],
      orders: [],
    });
    expect(draft.text.startsWith("Hola.")).toBe(true);
    expect(draft.costEstimateCop).toBe(0);
  });

  it("habla como asesor si el bot escaló", () => {
    const draft = buildInboxReplyTemplate({
      contactName: "Ana",
      messages: [msg({ direction: "inbound", body: "¿Cuándo llega?" })],
      orders: [],
      botQueue: "escalated",
    });
    expect(draft.text).toContain("asesor");
    expect(draft.text).toContain("Cuándo llega");
  });
});
