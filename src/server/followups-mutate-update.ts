import { isFollowupStageId, normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  normalizePriority,
  syncInboxAssigneeByPhone,
  syncInboxStageByPhone,
  type FollowupPriority,
} from "@/server/followups-core";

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

