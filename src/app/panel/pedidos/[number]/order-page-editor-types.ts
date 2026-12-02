import type { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load"; import type { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";
export type OrderPageData = Awaited<ReturnType<typeof loadOrderPageData>>;
export type OrderPagePreviews = ReturnType<typeof resolveOrderPageAgentPreviews>;
