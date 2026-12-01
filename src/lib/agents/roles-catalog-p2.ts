import type { AgentRoleDefinition } from "@/lib/agents/roles-types";

export const AGENT_ROLES_P2: AgentRoleDefinition[] = [
  {
    id: "AG-08",
    name: "Especialista en Publicidad",
    job: "Hipótesis y copy de prueba desde el catálogo; un humano confirma presupuesto. No compra anuncios solo.",
    tools: ["get_product_facts", "draft_campaign", "estimate_budget_note"],
    priority: "P2",
  },
  {
    id: "AG-09",
    name: "Agente de Posventa",
    job: "Borradores de resolución y aviso al cliente en incidencias; un humano decide y envía.",
    tools: ["get_order_history", "draft_resolution", "draft_customer_note"],
    priority: "P2",
  },
  {
    id: "AG-10",
    name: "Asistente SaaS",
    job: "Guía de alta según el estado local; nota de soporte para copiar. No abre tickets solo.",
    tools: ["get_onboarding_progress", "get_plan_limits", "draft_support_note"],
    priority: "P2",
  },
];
