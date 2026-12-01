import { describe, expect, it } from "vitest";
import { parseOpenAISaasGuide } from "@/server/agent-saas-guide";
import { saasGuideTestProgress as progress } from "@/server/agent-saas-guide-test-progress";

describe("parseOpenAISaasGuide", () => {
  it("limpia proveedores", () => {
    const parsed = parseOpenAISaasGuide(
      JSON.stringify({
        steps: ["Revisa Dropi", "Publica una ficha", "Atiende pendientes"],
        nextFocus: "Publica una ficha OpenAI tip",
        supportNote: "Hola, necesito ayuda con Dropi y OpenAI en el piloto.",
      }),
      progress,
    );
    expect(parsed?.steps[0]).toContain("sincronización");
    expect(parsed?.nextFocus).not.toMatch(/OpenAI/i);
    expect(parsed?.supportNote).not.toMatch(/Dropi|OpenAI/i);
  });

  it("rechaza vacío", () => {
    expect(parseOpenAISaasGuide(JSON.stringify({ steps: ["solo"] }), progress)).toBeNull();
  });
});
