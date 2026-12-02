import { describe, expect, it } from "vitest";
import { planRouteFromRules } from "@/server/agent-central";
describe("planRouteFromRules", () => {
  it("detecta margen y SKU", () => {
    const plan = planRouteFromRules("margen LAM-MES-01");
    expect(plan).toMatchObject({ sku: "LAM-MES-01", wantsMargin: true, wantsExplore: true, via: "reglas", costEstimateCop: 0 });
  });
  it("detecta borrador de contenido", () => expect(planRouteFromRules("borrador anuncio faja")).toMatchObject({ wantsContent: true, wantsMargin: false }));
  it("enruta preguntas de ficha", () => expect(planRouteFromRules("pregunta abierta asesor AG-05").wantsQuestions).toBe(true));
});
