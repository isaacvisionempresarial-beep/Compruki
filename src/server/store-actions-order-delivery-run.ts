import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

type SaveResult = { error?: string | null; order?: unknown };

export async function runOrderDeliverySave(
  formData: FormData, denied: string, failed: string, save: (orderId: string, actorName: string) => Promise<SaveResult>,
): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) return { error: denied, orderId };
  const result = await save(orderId, access.actorName);
  if (result.error || !result.order) return { error: result.error ?? failed, orderId };
  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}
