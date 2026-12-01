import { describe, expect, it } from "vitest";
import {
  clearCentralRoutePreviewCache,
  parseOpenAIRoutePlan,
  planRouteFromRules,
  rememberCentralRoute,
  getRememberedCentralRoute,
  type CentralRouteResult,
} from "@/server/agent-central";

describe("parseOpenAIRoutePlan", () => {
  it("lee banderas y focus sin Dropi/OpenAI", () => {
    const parsed = parseOpenAIRoutePlan(
      JSON.stringify({
        explore: true,
        margin: false,
        content: true,
        inbox: false,
        crm: true,
        orders: false,
        questions: false,
        sku: "CAM-BAS-01",
        order: "",
        focus: "Quiere copy y shortlist Dropi con OpenAI",
      }),
      "",
    );
    expect(parsed).toEqual({
      wantsExplore: true,
      wantsMargin: false,
      wantsContent: true,
      wantsInbox: false,
      wantsCrm: true,
      wantsOrders: false,
      wantsQuestions: false,
      sku: "CAM-BAS-01",
      orderNumber: "",
      focus: "Quiere copy y shortlist con",
    });
  });

  it("usa SKU de respaldo si el modelo no manda uno válido", () => {
    const parsed = parseOpenAIRoutePlan(
      JSON.stringify({
        explore: true,
        margin: true,
        content: false,
        inbox: false,
        crm: false,
        orders: false,
        questions: false,
        sku: "",
        order: "",
        focus: "Revisa precio",
      }),
      "FAJ-MOL-02",
    );
    expect(parsed?.sku).toBe("FAJ-MOL-02");
  });

  it("devuelve null si el JSON es inválido", () => {
    expect(parseOpenAIRoutePlan("{no-json", "")).toBeNull();
  });
});
