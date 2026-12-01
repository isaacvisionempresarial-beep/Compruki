import { describe, expect, it } from "vitest";
import {
  clearCentralRoutePreviewCache,
  parseOpenAIRoutePlan,
  planRouteFromRules,
  rememberCentralRoute,
  getRememberedCentralRoute,
  type CentralRouteResult,
} from "@/server/agent-central";

describe("cache de ruta Central", () => {
  it("recuerda el resultado para no re-enrutar al recargar", () => {
    clearCentralRoutePreviewCache();
    const result: CentralRouteResult = {
      intent: "margen LAM-MES-01",
      openaiUsed: true,
      via: "openai",
      costEstimateCop: 8,
      agents: ["AG-01", "AG-04"],
      summary: ["ok"],
      pending: [],
      explorerCount: 0,
      marginNote: null,
      draftChannels: [],
      suggestedLinks: [],
    };
    rememberCentralRoute(result);
    expect(getRememberedCentralRoute("margen LAM-MES-01")?.via).toBe("openai");
    expect(getRememberedCentralRoute("margen LAM-MES-01")?.costEstimateCop).toBe(8);
    clearCentralRoutePreviewCache();
    expect(getRememberedCentralRoute("margen LAM-MES-01")).toBeNull();
  });
});
