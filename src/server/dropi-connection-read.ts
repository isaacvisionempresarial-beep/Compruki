"use server";

import { emptyDropiQueue, type DropiQueueSnapshot } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { assertPanelAccess } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";
import { type LinkRow, missingTable, presentJob } from "@/server/dropi-connection-core";
import { reconcileNotedDropiNumbers } from "@/server/dropi-connection-reconcile";

export async function readDropiQueue(): Promise<DropiQueueSnapshot> {
  try {
    try {
      await reconcileNotedDropiNumbers();
    } catch {
      // La lectura sigue. Un fallo al conciliar no marca la tienda como conectada.
    }
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const connection = await supabase
      .from("provider_connections")
      .select("status, detail, credential_ref")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .maybeSingle();
    if (connection.error) {
      if (missingTable(connection.error.message)) {
        return emptyDropiQueue("Falta la tabla de conexión. Corre 011_dropi_connection.sql en Supabase. Dropi sigue sin estar conectado.");
      }
      return emptyDropiQueue("No se pudo leer la conexión. Dropi sigue sin estar conectado.");
    }

    const links = await supabase
      .from("provider_order_links")
      .select("order_id, order_number, sync_status, external_order_id, idempotency_key")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .order("created_at", { ascending: false })
      .limit(50);
    if (links.error) {
      if (missingTable(links.error.message)) {
        return emptyDropiQueue("Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. Dropi sigue sin estar conectado.");
      }
      return emptyDropiQueue("No se pudo leer la cola. Dropi sigue sin estar conectado.");
    }

    const detail = connection.data?.detail?.trim()
      ? connection.data.detail.trim()
      : "Sin autorización. No hay token ni contraseña guardados.";
    return {
      connection: {
        tableReady: true,
        status: "sin_autorizacion",
        passwordStored: false,
        tokenStored: false,
        appRegistered: false,
        detail: connection.data?.credential_ref
          ? `${detail} La referencia guardada no es un token usable. Sigue sin estar conectado.`
          : detail,
      },
      jobs: ((links.data ?? []) as LinkRow[]).map(presentJob),
    };
  } catch {
    return emptyDropiQueue("No se pudo leer la cola. Dropi sigue sin estar conectado.");
  }
}

export async function recordDropiAdvertisement(detail: string) {
  const text = detail.trim().slice(0, 400);
  if (!text) return;
  try {
    const access = await assertPanelAccess();
    if (!access) return;
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    await supabase
      .from("provider_connections")
      .update({
        status: "sin_autorizacion",
        credential_ref: null,
        scopes: "",
        last_checked_at: new Date().toISOString(),
        detail: text,
      })
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi");
  } catch {
    return;
  }
}
