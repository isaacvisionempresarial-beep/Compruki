import { describe, expect, it } from "vitest";
import { parseOpenAIOrderReading } from "@/server/agent-order-reading";

describe("parseOpenAIOrderReading", () => {
  it("limpia proveedores y limita", () => {
    const bullets = parseOpenAIOrderReading(
      JSON.stringify({ bullets: ["Pedido listo Dropi", "Sin cobro OpenAI", ""] }),
    );
    expect(bullets).toEqual(["Pedido listo", "Sin cobro"]);
  });

  it("devuelve null si no hay bullets", () => {
    expect(parseOpenAIOrderReading(JSON.stringify({ bullets: [] }))).toBeNull();
  });
});
