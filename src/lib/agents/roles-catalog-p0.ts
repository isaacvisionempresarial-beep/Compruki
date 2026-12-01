import type { AgentRoleDefinition } from "@/lib/agents/roles-types";

export const AGENT_ROLES_P0: AgentRoleDefinition[] = [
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
];
