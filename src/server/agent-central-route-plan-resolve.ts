import type { RoutePlan } from "@/server/agent-central-types";
import { parseOpenAIRoutePlan, planHasWork } from "@/server/agent-central-route-plan-parse";
import { planRouteFromRules } from "@/server/agent-central-route-plan-rules";
import { ROUTE_PLAN_SYSTEM } from "@/server/agent-central-route-plan-prompt";

export async function resolveRoutePlan(rawIntent: string): Promise<RoutePlan> {
  const rules = planRouteFromRules(rawIntent);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return rules;

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: ROUTE_PLAN_SYSTEM,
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
