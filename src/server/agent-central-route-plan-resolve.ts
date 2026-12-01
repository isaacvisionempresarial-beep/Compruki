import type { RoutePlan } from "@/server/agent-central-types";
import { parseOpenAIRoutePlan, planHasWork } from "@/server/agent-central-route-plan-parse";
import { planRouteFromRules } from "@/server/agent-central-route-plan-rules";

export async function resolveRoutePlan(rawIntent: string): Promise<RoutePlan> {
  const rules = planRouteFromRules(rawIntent);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return rules;

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres COMPRUKI Central (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {explore:boolean, margin:boolean, content:boolean, inbox:boolean, crm:boolean, orders:boolean, questions:boolean, sku:string, order:string, focus:string}.",
      "explore=catálogo local; margin=rentabilidad; content=borradores ficha/anuncio/copy.",
      "inbox=Inbox/WhatsApp/bot; crm=clientes/seguimientos; orders=pedidos/preparar; questions=preguntas de ficha AG-05.",
      "sku solo si aparece un código tipo ABC-DEF-01; order solo si hay PED-… o P-…; si no, \"\".",
      "focus: una frase corta en español colombiano. Sin Dropi ni OpenAI.",
      "Si la consulta es vaga, activa explore. Puedes activar varias banderas. No ejecutes acciones: solo enruta.",
    ].join(" ");
    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({ intent: rawIntent.trim() || "(resumen general)" }),
      maxTokens: 280,
    });
    if (!completion.ok) return rules;
    const parsed = parseOpenAIRoutePlan(completion.text, rules.sku, rules.orderNumber);
    if (!parsed) return rules;
    if (!planHasWork(parsed)) {
      return { ...rules, via: "openai", costEstimateCop: completion.costEstimateCop, focus: parsed.focus };
    }
    return { ...parsed, via: "openai", costEstimateCop: completion.costEstimateCop };
  } catch {
    return rules;
  }
}