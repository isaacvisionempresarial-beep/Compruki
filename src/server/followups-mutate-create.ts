import { isFollowupStageId, normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import {
  mapRow,
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  normalizePriority,
  syncInboxAssigneeByPhone,
  syncInboxStageByPhone,
  type FollowupPriority,
  type FollowupStatus,
  type FollowupTask,
} from "@/server/followups-core";

export async function createFollowup(input: {
  phone: string;
  customerName: string;
  orderNumber?: string;
  note: string;
  createdBy: string;
  stage?: FollowupStageId;
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
}): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const phone = normalizeCrmPhone(input.phone);
  const note = input.note.trim().replace(/\s+/g, " ").slice(0, 400);
  const stage = normalizeFollowupStage(input.stage ?? "nuevo");
  const assignedTo = (input.assignedTo ?? "").trim().slice(0, 80);
  const priority = normalizePriority(input.priority);
  const dueAt = input.dueAt?.trim() ? new Date(input.dueAt).toISOString() : null;
  if (phone.length < 7) return { error: "Falta un teléfono válido del pedido.", id: null };
  if (note.length < 4) return { error: "Escribe una nota corta para el seguimiento.", id: null };
  if (dueAt && Number.isNaN(Date.parse(dueAt))) return { error: "Fecha de vencimiento inválida.", id: null };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const base = {
      tenant_id: tenantId,
      phone,
      customer_name: input.customerName.trim().slice(0, 120),
      order_number: (input.orderNumber ?? "").trim().slice(0, 40),
      note,
      stage,
      status: "open",
      created_by: input.createdBy.trim().slice(0, 80),
    };
    const withPro = {
      ...base,
      assigned_to: assignedTo,
      due_at: dueAt,
      priority,
    };

    const proInsert = await supabase.from("followup_tasks").insert(withPro).select("id").single();
    if (!proInsert.error) {
      const sync = await syncInboxStageByPhone(tenantId, phone, stage);
      return {
        error: null,
        id: proInsert.data?.id ? String(proInsert.data.id) : null,
        syncWarning: sync.error
          ? "Seguimiento creado; no se pudo espejar la etapa al Inbox."
          : null,
      };
    }

    if (missingCrmProColumn(proInsert.error.message)) {
      const stageInsert = await supabase.from("followup_tasks").insert(base).select("id").single();
      if (!stageInsert.error) {
        const sync = await syncInboxStageByPhone(tenantId, phone, stage);
        return {
          error: null,
          id: stageInsert.data?.id ? String(stageInsert.data.id) : null,
          syncWarning: sync.error
            ? "Seguimiento creado; no se pudo espejar la etapa al Inbox."
            : null,
        };
      }
      if (missingStageColumn(stageInsert.error.message)) {
        const { stage: _stage, ...legacyPayload } = base;
        const legacy = await supabase.from("followup_tasks").insert(legacyPayload).select("id").single();
        if (legacy.error) {
          return {
            error: missingTable(legacy.error.message)
              ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
              : legacy.error.message,
            id: null,
          };
        }
        return { error: null, id: legacy.data?.id ? String(legacy.data.id) : null };
      }
      return {
        error: missingTable(stageInsert.error.message)
          ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
          : stageInsert.error.message,
        id: null,
      };
    }

    return {
      error: missingTable(proInsert.error.message)
        ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
        : /stage/i.test(proInsert.error.message)
          ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql (o 021/022)."
          : proInsert.error.message,
      id: null,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el seguimiento.",
      id: null,
    };
  }
}


