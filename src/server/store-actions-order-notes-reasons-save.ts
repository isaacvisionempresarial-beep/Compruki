import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import type { saveIncidenceReason, saveReturnReason } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";
export async function saveReasonFromForm(save: typeof saveIncidenceReason | typeof saveReturnReason, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""); const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite anotar en este pedido.", orderId };
  const result = await save(orderId, String(formData.get("customerReason") ?? ""), access.actorName);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo guardar el motivo.", orderId };
  if (!result.saved) return { error: null, orderId };
  refreshOrderScreens(); revalidatePath("/panel"); revalidatePath(`/tienda/pedido/${orderId}`); return { error: null, orderId };
}
