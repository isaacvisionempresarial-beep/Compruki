import { describe, expect, it } from "vitest";
import { buildCifrasReading } from "@/server/agent-tools";
import {
  analystTestMargins as margins,
  analystTestOrders as orders,
  analystTestScenarios as scenarios,
} from "@/server/agent-analyst-openai-test-data";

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
