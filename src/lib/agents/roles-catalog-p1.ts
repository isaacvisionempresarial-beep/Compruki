import type { AgentRoleDefinition } from "@/lib/agents/roles-types";

export const AGENT_ROLES_P1: AgentRoleDefinition[] = [
  {
    id: "AG-05",
    name: "Asesor de Ventas",
    job: "Responder dudas verificables del catálogo público; si no alcanza, handoff con borrador para revisión humana.",
    tools: ["search_public_catalog", "get_delivery_terms", "request_human_handoff", "draft_owner_answer"],
    priority: "P1",
  },
  {
    id: "AG-06",
    name: "Gestor de Pedidos",
    job: "Lectura del pedido y paquete de preparación/sync a mano; un humano confirma. No envía al proveedor solo.",
    tools: ["get_order_status", "draft_order_reading", "prepare_order_submission"],
    priority: "P1",
  },
  {
    id: "AG-07",
    name: "Gestor de Clientes",
    job: "Borradores en Inbox WhatsApp y desde el pedido; priorizar y mover seguimientos CRM. Un humano revisa y envía.",
    tools: [
      "draft_inbox_reply",
      "draft_customer_message",
      "list_order_contacts",
      "prioritize_followups",
      "create_followup_task",
      "move_followup_stage",
    ],
    priority: "P1",
  },
  {
    id: "AG-11",
    name: "Bot WhatsApp",
    job: "Auto-responde en Inbox con FAQ de operación y ficha de producto; handoff temporizado a CRM y retoma ventana 24 h.",
    tools: [
      "match_tenant_faq",
      "answer_product_question",
      "send_whatsapp_text",
      "create_followup_task",
      "reengage_window",
    ],
    priority: "P1",
  },
];
