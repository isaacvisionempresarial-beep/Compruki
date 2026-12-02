import type { AgentRoleDefinition } from "@/lib/agents/roles-types";
import { AGENT_ROLES_P1_B } from "@/lib/agents/roles-catalog-p1-b";

export const AGENT_ROLES_P1: AgentRoleDefinition[] = [
  {
    id: "AG-05", name: "Asesor de Ventas",
    job: "Responder dudas verificables del catálogo público; si no alcanza, handoff con borrador para revisión humana.",
    tools: ["search_public_catalog", "get_delivery_terms", "request_human_handoff", "draft_owner_answer"], priority: "P1",
  },
  { id: "AG-06", name: "Gestor de Pedidos", job: "Lectura del pedido y paquete de preparación/sync a mano; un humano confirma. No envía al proveedor solo.", tools: ["get_order_status", "draft_order_reading", "prepare_order_submission"], priority: "P1" },
  ...AGENT_ROLES_P1_B,
];
