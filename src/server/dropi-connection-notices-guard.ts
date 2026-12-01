import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingTable } from "@/server/dropi-connection-core";

export async function guardOperationalNotice(orderId: string): Promise<DropiEnqueueState | null> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const link = await supabase
      .from("provider_order_links")
      .select("id, sync_status, external_order_id")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .eq("order_id", orderId)
      .maybeSingle();
    if (link.error) {
      return {
        error: missingTable(link.error.message)
          ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
          : "No se pudo leer la cola. El pedido no cambió.",
        message: null,
      };
    }
    if (!link.data) {
      return { error: "Primero déjalo en la cola. El aviso no envía el pedido y el total guardado no cambia.", message: null };
    }
    if (link.data.external_order_id) {
      return { error: null, message: "Ya está conciliado a mano. No se crea un aviso de envío. El total guardado no cambió." };
    }
    if (link.data.sync_status === "incidencia") {
      return { error: null, message: "El aviso ya estaba. No se creó otro y no se envió a Dropi." };
    }
  } catch {
    return { error: "No se pudo registrar el aviso. No se envió a Dropi.", message: null };
  }
  return null;
}
