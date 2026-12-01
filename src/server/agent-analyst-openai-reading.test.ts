import { describe, expect, it } from "vitest";
import { buildCifrasReading, parseOpenAIAnalystReading } from "@/server/agent-tools";
import { margins, orders, scenarios } from "@/server/agent-analyst-openai-fixtures";

describe("buildCifrasReading", () => {
  it("arma bullets de un SKU", () => {
    const reading = buildCifrasReading(margins, scenarios, orders, "LAM-MES-01");
    expect(reading.via).toBe("cifras");
    expect(reading.costEstimateCop).toBe(0);
    expect(reading.bullets[0]).toContain("LAM-MES-01");
    expect(reading.bullets.some((line) => line.includes("Pedidos"))).toBe(true);
  });

  it("avisa si el SKU no existe", () => {
    const reading = buildCifrasReading([], [], orders, "NO-EXISTE");
    expect(reading.bullets[0]).toContain("no está en el catálogo");
  });
});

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
