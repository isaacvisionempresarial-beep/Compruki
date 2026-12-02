import type { AgentRoleDefinition } from "@/lib/agents/roles-types";

export const AGENT_ROLES_P1_B: AgentRoleDefinition[] = [
  {
    id: "AG-07", name: "Gestor de Clientes",
    job: "Borradores en Inbox WhatsApp y desde el pedido; priorizar y mover seguimientos CRM. Un humano revisa y envía.",
    tools: ["draft_inbox_reply", "draft_customer_message", "list_order_contacts", "prioritize_followups", "create_followup_task", "move_followup_stage"], priority: "P1",
  },
  {
    id: "AG-11", name: "Bot WhatsApp",
    job: "Auto-responde en Inbox con FAQ de operación y ficha de producto; handoff temporizado a CRM y retoma ventana 24 h.",
    tools: ["match_tenant_faq", "answer_product_question", "send_whatsapp_text", "create_followup_task", "reengage_window"], priority: "P1",
  },
];
