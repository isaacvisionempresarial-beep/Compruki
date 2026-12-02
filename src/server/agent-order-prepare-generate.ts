import { listOrders } from "@/server/order-store";
import { rememberOrderPrepare } from "@/server/agent-order-prepare-cache";
import { buildOrderPrepareTemplate } from "@/server/agent-order-prepare-local";
import { generateOrderPrepareViaOpenAI } from "@/server/agent-order-prepare-generate-openai";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";
export async function generateOrderPrepare(orderNumber: string): Promise<OrderPreparePack | null> { const needle = orderNumber.trim(); const order = needle ? (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle)) : undefined; if (!order) return null; const template = buildOrderPrepareTemplate(order, await (await import("@/server/catalog-store")).listSizeGuides()); if (!(await import("@/server/openai-client")).openAIKeyConfigured()) { rememberOrderPrepare(template); return template; } return generateOrderPrepareViaOpenAI(order, template); }
