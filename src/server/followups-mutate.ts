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

export async function moveFollowupStage(input: {
  id: string;
  stage: FollowupStageId;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  if (!isFollowupStageId(input.stage)) return { error: "Etapa no válida." };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const existing = await supabase
      .from("followup_tasks")
      .select("phone, stage")
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open")
      .maybeSingle();
    if (existing.error) {
      return {
        error: missingStageColumn(existing.error.message)
          ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql."
          : missingTable(existing.error.message)
            ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
            : existing.error.message,
      };
    }
    if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado." };
    const previousStage = normalizeFollowupStage(String(existing.data.stage ?? "nuevo"));
    const { error } = await supabase
      .from("followup_tasks")
      .update({ stage: input.stage })
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open");

    if (error) {
      return {
        error: missingStageColumn(error.message)
          ? "Falta la columna stage. Ejecuta supabase/migrations/014_followup_pipeline.sql."
          : missingTable(error.message)
            ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
            : error.message,
      };
    }
    let syncWarning: string | null = null;
    if (existing.data.phone) {
      const sync = await syncInboxStageByPhone(
        tenantId,
        String(existing.data.phone),
        input.stage,
        previousStage,
      );
      if (sync.error) {
        syncWarning = "Etapa CRM guardada; no se pudo espejar al Inbox.";
      }
    }
    return { error: null, syncWarning };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo mover el seguimiento.",
    };
  }
}

export async function updateFollowupMeta(input: {
  id: string;
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
  note?: string;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };

  const patch: Record<string, unknown> = {};
  if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
  if (input.priority !== undefined) patch.priority = normalizePriority(input.priority);
  if (input.note !== undefined) {
    const raw = input.note.trim().replace(/\s+/g, " ").slice(0, 400);
    // Vacío o saludo corto → nota neutra (evita que quede "Hols"/"Hola" pegado).
    const greetingOnly =
      /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(raw);
    const note =
      !raw || raw.length < 4 || greetingOnly ? "Seguimiento WhatsApp" : raw;
    patch.note = note;
  }
  if (input.dueAt !== undefined) {
    if (!input.dueAt || !input.dueAt.trim()) {
      patch.due_at = null;
    } else {
      const iso = new Date(input.dueAt).toISOString();
      if (Number.isNaN(Date.parse(iso))) return { error: "Fecha de vencimiento inválida." };
      patch.due_at = iso;
    }
  }
  if (Object.keys(patch).length === 0) return { error: null };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    let previousAssignee = "";
    let phoneForSync = "";
    if (input.assignedTo !== undefined) {
      const existing = await supabase
        .from("followup_tasks")
        .select("phone, assigned_to")
        .eq("tenant_id", tenantId)
        .eq("id", id)
        .eq("status", "open")
        .maybeSingle();
      if (existing.error) {
        return {
          error: missingCrmProColumn(existing.error.message)
            ? "Falta la migración 022_crm_pipeline_pro.sql (asignación / vencimiento)."
            : missingTable(existing.error.message)
              ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
              : existing.error.message,
        };
      }
      if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado." };
      previousAssignee = String(existing.data.assigned_to ?? "");
      phoneForSync = String(existing.data.phone ?? "");
    }
    const { data, error } = await supabase
      .from("followup_tasks")
      .update(patch)
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open")
      .select("phone")
      .maybeSingle();

    if (error) {
      return {
        error: missingCrmProColumn(error.message)
          ? "Falta la migración 022_crm_pipeline_pro.sql (asignación / vencimiento)."
          : missingTable(error.message)
            ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
            : error.message,
      };
    }
    const phone = phoneForSync || String(data?.phone ?? "");
    let syncWarning: string | null = null;
    if (phone && input.assignedTo !== undefined) {
      const sync = await syncInboxAssigneeByPhone(
        tenantId,
        phone,
        input.assignedTo.trim(),
        previousAssignee,
      );
      if (sync.error) {
        syncWarning = "CRM actualizado; no se pudo espejar el responsable al Inbox.";
      }
    }
    return { error: null, syncWarning };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.",
    };
  }
}

export async function resolveFollowup(input: {
  id: string;
  status: "done" | "dismissed";
  resolvedBy: string;
}): Promise<{ error: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("followup_tasks")
      .update({
        status: input.status,
        resolved_by: input.resolvedBy.trim().slice(0, 80),
        resolved_at: new Date().toISOString(),
      })
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open");

    if (error) {
      return {
        error: missingTable(error.message)
          ? "Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql."
          : error.message,
      };
    }
    return { error: null };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo cerrar el seguimiento.",
    };
  }
}
