import type { ActionOrder, OrderAction } from "@/lib/order-actions-specs"; import { ACTION_RULES } from "@/lib/order-actions-apply-rules";
export function actionAllowed(order: ActionOrder, action: OrderAction) { return ACTION_RULES[action]?.(order) ?? false; }
