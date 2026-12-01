import { describe, expect, it } from "vitest";
import { planRouteFromRules } from "@/server/agent-central";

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

  it("enruta preguntas de ficha", () => {
    const plan = planRouteFromRules("pregunta abierta asesor AG-05");
    expect(plan.wantsQuestions).toBe(true);
  });
});
