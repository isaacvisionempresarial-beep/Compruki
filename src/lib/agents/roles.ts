export type AgentPriority = "P0-IA" | "P1" | "P2";

export type AgentRoleDefinition = {
  id: string;
  name: string;
  job: string;
  tools: string[];
  priority: AgentPriority;
};

/** Catálogo de diseño del Documento Maestro. No implica que estén desplegados. */
export const AGENT_ROLES: AgentRoleDefinition[] = [
  {
    id: "AG-01",
    name: "COMPRUKI Central",
    job: "Comprender intención, coordinar especialistas, resumir propuestas y presentar pendientes de aprobación.",
    tools: ["route_task", "get_store_summary", "list_pending_approvals"],
    priority: "P0-IA",
  },
  {
    id: "AG-02",
    name: "Explorador de Productos",
    job: "Buscar categorías y productos autorizados, revisar fichas y costos; shortlist trazable.",
    tools: ["search_provider_products", "get_product_details", "get_catalog_categories"],
    priority: "P0-IA",
  },
  {
    id: "AG-03",
    name: "Creador de Contenido",
    job: "Borradores de títulos, descripciones, anuncios y variantes por canal para revisión humana.",
    tools: ["get_product_facts", "get_brand_guidelines", "save_content_draft"],
    priority: "P0-IA",
  },
  {
    id: "AG-04",
    name: "Analista de Rentabilidad",
    job: "Explicar margen y escenarios con cifras del catálogo y pedidos; sin inventar datos.",
    tools: ["calculate_margin", "compare_price_scenarios", "get_order_financials"],
    priority: "P0-IA",
  },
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

export function agentRolesByPriority(priority: AgentPriority) {
  return AGENT_ROLES.filter((role) => role.priority === priority);
}
