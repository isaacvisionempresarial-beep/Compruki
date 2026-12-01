import { describe, expect, it } from "vitest";
import { parseOpenAIAnalystReading } from "@/server/agent-tools";

describe("parseOpenAIAnalystReading", () => {
  it("limpia Dropi/OpenAI y limita bullets", () => {
    const bullets = parseOpenAIAnalystReading(
      JSON.stringify({
        bullets: ["Margen Dropi alto", "Pedidos con OpenAI ok", "", 12],
      }),
    );
    expect(bullets).toEqual(["Margen alto", "Pedidos con ok"]);
  });

  it("devuelve null si no hay bullets útiles", () => {
    expect(parseOpenAIAnalystReading(JSON.stringify({ bullets: [] }))).toBeNull();
    expect(parseOpenAIAnalystReading("no-json")).toBeNull();
  });
});
