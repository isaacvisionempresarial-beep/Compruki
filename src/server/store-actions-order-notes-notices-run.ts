import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

type MarkResult = { error?: string | null; order?: unknown };

export async function runOrderNoteMark<I extends "avisar" | "leer">(
  formData: FormData, positive: I, failed: string, mark: (orderId: string, intent: I | "quitar", actorName: string) => Promise<MarkResult>,
): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite anotar en este pedido.", orderId };
  const result = await mark(orderId, formData.get("intent") === "quitar" ? "quitar" : positive, access.actorName);
  if (result.error || !result.order) return { error: result.error ?? failed, orderId };
  refreshOrderScreens();
  revalidatePath("/panel");
  return { error: null, orderId };
}
