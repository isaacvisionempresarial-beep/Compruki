import { describe, expect, it } from "vitest";
import { planRouteFromRules } from "@/server/agent-central";

describe("planRouteFromRules", () => {
  it("detecta margen y SKU", () => {
    const plan = planRouteFromRules("margen LAM-MES-01");
    expect(plan).toMatchObject({ sku: "LAM-MES-01", wantsMargin: true, wantsExplore: true, via: "reglas", costEstimateCop: 0 });
  });
  it("detecta borrador de contenido", () => expect(planRouteFromRules("borrador anuncio faja")).toMatchObject({ wantsContent: true, wantsMargin: false }));
  it("enruta Inbox y bot sin activar solo catálogo", () => expect(planRouteFromRules("revisa inbox whatsapp bot handoff")).toMatchObject({ wantsInbox: true, wantsExplore: false }));
  it("enruta pedido por número", () => expect(planRouteFromRules("preparar pedido PED-120")).toMatchObject({ wantsOrders: true, orderNumber: expect.stringMatching(/PED-?120/i) }));
  it("enruta preguntas de ficha", () => expect(planRouteFromRules("pregunta abierta asesor AG-05").wantsQuestions).toBe(true));
});
