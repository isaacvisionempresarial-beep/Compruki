import type { StoreOrder } from "@/lib/store-order";
import { rememberOrderPrepare } from "@/server/agent-order-prepare-cache";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";
import { requestOrderPreparePack } from "@/server/agent-order-prepare-generate-openai-pack";

export async function generateOrderPrepareViaOpenAI(order: StoreOrder, template: OrderPreparePack): Promise<OrderPreparePack> {
  const pack = (await requestOrderPreparePack(order, template).catch(() => null)) ?? template;
  rememberOrderPrepare(pack);
  return pack;
}
