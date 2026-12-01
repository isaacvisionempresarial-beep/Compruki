import { describe, expect, it } from "vitest";
import { parseOpenAIRoutePlan } from "@/server/agent-central";
import {
  ROUTE_PLAN_CONTENT,
  ROUTE_PLAN_CONTENT_EXPECTED,
  ROUTE_PLAN_SKU_FALLBACK,
} from "@/server/agent-central-parse-route-fixtures";

describe("parseOpenAIRoutePlan", () => {
  it("lee banderas y focus sin Dropi/OpenAI", () => {
    const parsed = parseOpenAIRoutePlan(JSON.stringify(ROUTE_PLAN_CONTENT), "");
    expect(parsed).toEqual(ROUTE_PLAN_CONTENT_EXPECTED);
  });

  it("usa SKU de respaldo si el modelo no manda uno válido", () => {
    const parsed = parseOpenAIRoutePlan(JSON.stringify(ROUTE_PLAN_SKU_FALLBACK), "FAJ-MOL-02");
    expect(parsed?.sku).toBe("FAJ-MOL-02");
  });

  it("devuelve null si el JSON es inválido", () => {
    expect(parseOpenAIRoutePlan("{no-json", "")).toBeNull();
  });
});
