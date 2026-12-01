import {
  AGENT_LABEL,
  type RoutePlan,
  type RoutedAgent,
} from "@/server/agent-central-types";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

export function initCentralRouteSummary(plan: RoutePlan, uniqueAgents: RoutedAgent[]) {
  const summary: string[] = [
    plan.via === "openai"
      ? "OpenAI interpretó la intención; datos y tools son locales (sin Dropi en vivo)."
      : "Recorrido con reglas y datos locales (OpenAI no respondió o no hay clave).",
    `Agentes señalados: ${uniqueAgents.map((id) => AGENT_LABEL[id]).join(", ")}.`,
  ];
  if (plan.focus) summary.push(`Lectura Central: ${plan.focus}`);
  const suggestedLinks: SuggestedLink[] = [{ label: "Centro de agentes", href: "/panel/agentes" }];
  return { summary, suggestedLinks };
}
