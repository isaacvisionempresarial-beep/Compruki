import { describe, expect, it } from "vitest";
import { parseOpenAIRoutePlan } from "@/server/agent-central";
import {
  expectedRoutePlanWithFocus,
  routePlanMissingSku,
  routePlanWithFocus,
} from "@/server/agent-central-openai-parse-fixtures";

describe("parseOpenAIRoutePlan", () => {
  it("lee banderas y focus sin Dropi/OpenAI", () => {
    const parsed = parseOpenAIRoutePlan(JSON.stringify(routePlanWithFocus), "");
    expect(parsed).toEqual(expectedRoutePlanWithFocus);
  });

  it("usa SKU de respaldo si el modelo no manda uno válido", () => {
    const parsed = parseOpenAIRoutePlan(JSON.stringify(routePlanMissingSku), "FAJ-MOL-02");
    expect(parsed?.sku).toBe("FAJ-MOL-02");
  });

  it("devuelve null si el JSON es inválido", () => {
    expect(parseOpenAIRoutePlan("{no-json", "")).toBeNull();
  });
});
