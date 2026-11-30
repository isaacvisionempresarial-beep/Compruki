"use server";

import { revalidatePath } from "next/cache";
import { dropiAdapter, type DropiEnqueueState } from "@/lib/dropi-provider";
import { awaitsDropiNumber, isStoreOrderId, validateProviderRef } from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { appendOrderHistory, getOrder } from "@/server/order-store";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";
import { QUEUE_NOTE, missingTable } from "@/server/dropi-connection-core";
import { writeBlockedJob } from "@/server/dropi-connection-reconcile";

export async function enqueueDropiSend(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const denied = dropiAdapter.createOrder();
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar un pedido en la cola.", message: null };
  if (!hasPermission(access, "store_settings")) {
    return { error: "Tu rol no permite dejar pedidos en la cola. No se envió ni se cobró.", message: null };
  }

  const orderId = String(formData.get("orderId") ?? "").trim();
  if (!isStoreOrderId(orderId)) {
    return { error: "No encontré ese pedido. El total guardado no cambió.", message: null };
  }

  const order = await getOrder(orderId);
  if (!order) return { error: "No encontré ese pedido. El total guardado no cambió.", message: null };
  if (!awaitsDropiNumber(order)) {
    return {
      error: "Este pedido no se encola. Hace falta confirmarlo y que todavía no tenga número de Dropi. El total guardado no cambió.",
      message: null,
    };
  }
  if (!/^[0-9a-f-]{36}$/i.test(order.idempotencyKey)) {
    return { error: "Este pedido no tiene una clave estable. No se encoló.", message: null };
  }

  const idempotencyKey = `dropi:${order.idempotencyKey}`;
  let alreadyQueued = false;
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const existing = await supabase
      .from("provider_order_links")
      .select("id, external_order_id")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .eq("order_id", order.id)
      .maybeSingle();
    if (existing.error) {
      return {
        error: missingTable(existing.error.message)
          ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
          : "No se pudo leer la cola. El pedido no cambió.",
        message: null,
      };
    }

    if (existing.data?.external_order_id) {
      return {
        error: null,
        message: "Ya está conciliado a mano. No se crea otro envío. El total guardado no cambió.",
      };
    }

    alreadyQueued = Boolean(existing.data);
    if (!alreadyQueued) {
      const inserted = await supabase.from("provider_order_links").insert({
        tenant_id: tenantId,
        order_id: order.id,
        order_number: order.number,
        provider: "dropi",
        external_order_id: null,
        idempotency_key: idempotencyKey,
        sync_status: "bloqueado",
      });
      if (inserted.error) {
        if (inserted.error.code === "23505") {
          alreadyQueued = true;
        } else {
          return {
            error: missingTable(inserted.error.message)
              ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
              : "No se pudo dejar el pedido en la cola. No se envió a Dropi.",
            message: null,
          };
        }
      }
    }

    const job = await supabase.from("integration_jobs").insert({
      tenant_id: tenantId,
      job_type: "enviar_pedido",
      status: "bloqueado",
      attempts: 0,
      next_run_at: null,
      correlation_id: order.id,
      order_number: order.number,
      idempotency_key: idempotencyKey,
      last_detail: denied.detail,
    });
    if (job.error && job.error.code !== "23505") {
      return {
        error: missingTable(job.error.message)
          ? "Falta la tabla de trabajos. Corre 011_dropi_connection.sql en Supabase. No se envió a Dropi."
          : "La cola quedó a medias. Recarga Sincronización. No se envió a Dropi.",
        message: null,
      };
    }

    if (!alreadyQueued) {
      const noted = await appendOrderHistory(order.id, QUEUE_NOTE, access.actorName);
      if (noted.error) {
        return { error: "Quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null };
      }
    }
  } catch {
    return { error: "No se pudo dejar el pedido en la cola. No se envió a Dropi.", message: null };
  }

  revalidatePath("/panel/sincronizacion");
  revalidatePath("/panel/conexiones");
  revalidatePath("/panel/pedidos", "layout");
  return {
    error: null,
    message: alreadyQueued
      ? "Ya estaba en la cola. No se creó otra. No se envió a Dropi y el total guardado no cambió."
      : "Quedó en la cola, bloqueado. Dropi no está conectado: no se creó una orden allá y el total guardado no cambió.",
  };
}
