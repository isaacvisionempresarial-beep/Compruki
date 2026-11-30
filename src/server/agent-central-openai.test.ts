import { describe, expect, it } from "vitest";
import {
  clearCentralRoutePreviewCache,
  parseOpenAIRoutePlan,
  planRouteFromRules,
  rememberCentralRoute,
  getRememberedCentralRoute,
  type CentralRouteResult,
} from "@/server/agent-central";

describe("planRouteFromRules", () => {
  it("detecta margen y SKU", () => {
    const plan = planRouteFromRules("margen LAM-MES-01");
    expect(plan.sku).toBe("LAM-MES-01");
    expect(plan.wantsMargin).toBe(true);
    expect(plan.wantsExplore).toBe(true);
    expect(plan.via).toBe("reglas");
    expect(plan.costEstimateCop).toBe(0);
  });

  it("detecta borrador de contenido", () => {
    const plan = planRouteFromRules("borrador anuncio faja");
    expect(plan.wantsContent).toBe(true);
    expect(plan.wantsMargin).toBe(false);
  });

  it("enruta Inbox y bot sin activar solo catálogo", () => {
    const plan = planRouteFromRules("revisa inbox whatsapp bot handoff");
    expect(plan.wantsInbox).toBe(true);
    expect(plan.wantsExplore).toBe(false);
  });

  it("enruta pedido por número", () => {
    const plan = planRouteFromRules("preparar pedido PED-120");
    expect(plan.wantsOrders).toBe(true);
    expect(plan.orderNumber).toMatch(/PED-?120/i);
  });

  it("enruta preguntas de ficha", () => {
    const plan = planRouteFromRules("pregunta abierta asesor AG-05");
    expect(plan.wantsQuestions).toBe(true);
  });
});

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
