import { describe, expect, it } from "vitest";
import { parseOpenAIExplorerPlan } from "@/server/agent-explorer";
import { products } from "@/server/agent-explorer-test-products";

describe("parseOpenAIExplorerPlan", () => {
  it("ordena SKUs válidos y limpia bullets", () => {
    const raw = JSON.stringify({ skus: ["FAJ-MOL-02", "NO-EXISTE", "LAM-MES-01"], bullets: ["Mejor match Dropi ropa", "OpenAI sugiere faja"] });
    const parsed = parseOpenAIExplorerPlan(raw, products);
    expect(parsed?.skus).toEqual(["FAJ-MOL-02", "LAM-MES-01"]);
    expect(parsed?.bullets).toEqual(["Mejor match ropa", "sugiere faja"]);
  });
  it("devuelve null si no hay datos útiles", () => {
    expect(parseOpenAIExplorerPlan(JSON.stringify({ skus: [], bullets: [] }), products)).toBeNull();
    expect(parseOpenAIExplorerPlan("no-json", products)).toBeNull();
  });
});
