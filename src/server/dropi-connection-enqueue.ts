"use server";

import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { enqueueDropiForActor } from "@/server/dropi-connection-enqueue-run";

export async function enqueueDropiSend(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar un pedido en la cola.", message: null };
  if (!hasPermission(access, "store_settings")) return { error: "Tu rol no permite dejar pedidos en la cola. No se envió ni se cobró.", message: null };
  return enqueueDropiForActor(formData, access.actorName);
}
