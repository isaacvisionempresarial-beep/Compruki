import { describe, expect, it } from "vitest";
import { parseOpenAISupportDraft } from "@/server/agent-support-draft";

describe("parseOpenAISupportDraft", () => {
  it("limpia proveedores", () => {
    const parsed = parseOpenAISupportDraft(
      JSON.stringify({
        bullets: ["Revisar sync Dropi", "Confirmar con cliente"],
        customerNote: "Hola Ana. Estamos con OpenAI revisando tu pedido.",
      }),
    );
    expect(parsed?.bullets[0]).toBe("Revisar sync");
    expect(parsed?.customerNote).toBe("Hola Ana. Estamos con revisando tu pedido.");
  });

  it("rechaza vacío", () => {
    expect(parseOpenAISupportDraft(JSON.stringify({ bullets: [], customerNote: "" }))).toBeNull();
  });
});
