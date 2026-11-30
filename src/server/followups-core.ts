import {
  isFollowupStageId,
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import {
  compareOpenFollowupsByUrgency,
  normalizeCrmPhone,
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
} from "@/lib/crm-contacts";
export {
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
} from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { normalizeWaPhone } from "@/server/whatsapp/connection";

export type FollowupStatus = "open" | "done" | "dismissed";
export type FollowupPriority = "low" | "normal" | "high";

export type FollowupTask = {
  id: string;
  phone: string;
  customerName: string;
  orderNumber: string;
  note: string;
  stage: FollowupStageId;
  status: FollowupStatus;
  assignedTo: string;
  dueAt: string | null;
  priority: FollowupPriority;
  createdBy: string;
  resolvedBy: string;
  resolvedAt: string | null;
  createdAt: string;
};

export function missingTable(message: string) {
  return (
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    message.includes("followup_tasks")
  );
}

export function missingStageColumn(message: string) {
  return (
    message.includes("stage") &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}

export function missingCrmProColumn(message: string) {
  return (
    /(assigned_to|due_at|priority)/i.test(message) &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}

export function normalizePriority(value: string | null | undefined): FollowupPriority {
  const raw = (value ?? "").trim().toLowerCase();
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

export async function probeFollowupsTable(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("followup_tasks").select("id").eq("tenant_id", tenantId).limit(1);
    if (!error) return true;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

/** True si existe la columna stage (migración 014). */
export async function probeFollowupPipeline(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("followup_tasks")
      .select("stage")
      .eq("tenant_id", tenantId)
      .limit(1);
    if (!error) return true;
    if (missingStageColumn(error.message)) return false;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

/** True si existen assigned_to / due_at (migración 022). */
export async function probeFollowupCrmPro(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("followup_tasks")
      .select("assigned_to, due_at, priority")
      .eq("tenant_id", tenantId)
      .limit(1);
    if (!error) return true;
    if (missingCrmProColumn(error.message)) return false;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

export function mapRow(row: Record<string, unknown>): FollowupTask {
  const statusRaw = String(row.status ?? "open");
  const status: FollowupStatus =
    statusRaw === "done" || statusRaw === "dismissed" ? statusRaw : "open";
  return {
    id: String(row.id),
    phone: String(row.phone ?? ""),
    customerName: typeof row.customer_name === "string" ? row.customer_name : "",
    orderNumber: typeof row.order_number === "string" ? row.order_number : "",
    note: typeof row.note === "string" ? row.note : "",
    stage: normalizeFollowupStage(typeof row.stage === "string" ? row.stage : "nuevo"),
    status,
    assignedTo: typeof row.assigned_to === "string" ? row.assigned_to : "",
    dueAt: row.due_at ? String(row.due_at) : null,
    priority: normalizePriority(typeof row.priority === "string" ? row.priority : "normal"),
    createdBy: typeof row.created_by === "string" ? row.created_by : "",
    resolvedBy: typeof row.resolved_by === "string" ? row.resolved_by : "",
    resolvedAt: row.resolved_at ? String(row.resolved_at) : null,
    createdAt: String(row.created_at ?? ""),
  };
}

export const SELECT_PRO =
  "id, phone, customer_name, order_number, note, stage, status, assigned_to, due_at, priority, created_by, resolved_by, resolved_at, created_at";

export const SELECT_STAGE =
  "id, phone, customer_name, order_number, note, stage, status, created_by, resolved_by, resolved_at, created_at";

export const SELECT_LEGACY =
  "id, phone, customer_name, order_number, note, status, created_by, resolved_by, resolved_at, created_at";

/** Une buckets (vencido / hoy / alta / reciente) sin duplicar y aplica el tope de urgencia. */
export function mergeOpenFollowupBuckets(
  buckets: FollowupTask[][],
  limit: number,
  today = new Date().toISOString().slice(0, 10),
): FollowupTask[] {
  const byId = new Map<string, FollowupTask>();
  for (const bucket of buckets) {
    for (const task of bucket) {
      if (!byId.has(task.id)) byId.set(task.id, task);
    }
  }
  return [...byId.values()]
    .sort((a, b) => compareOpenFollowupsByUrgency(a, b, today))
    .slice(0, Math.max(1, limit));
}

export function sortOpenFollowups(rows: FollowupTask[]): FollowupTask[] {
  const today = new Date().toISOString().slice(0, 10);
  return [...rows].sort((a, b) => compareOpenFollowupsByUrgency(a, b, today));
}

export function dayAfter(isoDay: string) {
  const at = new Date(`${isoDay}T12:00:00.000Z`);
  at.setUTCDate(at.getUTCDate() + 1);
  return at.toISOString().slice(0, 10);
}

export type OpenFollowupOpsCounts = {
  open: number;
  overdue: number;
  today: number;
  high: number;
  mine: number;
};


export function phoneCandidates(phoneRaw: string): string[] {
  const waPhone = normalizeWaPhone(phoneRaw) || normalizeCrmPhone(phoneRaw);
  if (!waPhone) return [];
  const candidates = new Set<string>([waPhone]);
  if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
  if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  return [...candidates];
}

export type SyncResult = { error: string | null };

export async function syncInboxStageByPhone(
  tenantId: string,
  phoneRaw: string,
  stage: FollowupStageId,
  previousFollowupStage: FollowupStageId = "nuevo",
): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(phoneRaw);
    if (phones.length === 0) return { error: null };
    const supabase = createAdminSupabase();
    const now = new Date().toISOString();
    const listed = await supabase
      .from("whatsapp_conversations")
      .select("id, pipeline_stage")
      .eq("tenant_id", tenantId)
      .in("phone", phones);
    if (listed.error) return { error: listed.error.message };
    if (!listed.data?.length) return { error: null };
    const ids = listed.data
      .filter((row) =>
        shouldMirrorFollowupStageToConversation(String(row.pipeline_stage ?? ""), previousFollowupStage),
      )
      .map((row) => String(row.id))
      .filter(Boolean);
    if (ids.length === 0) return { error: null };
    const updated = await supabase
      .from("whatsapp_conversations")
      .update({ pipeline_stage: stage, updated_at: now })
      .in("id", ids);
    if (updated.error) return { error: updated.error.message };
    return { error: null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo espejar la etapa al Inbox." };
  }
}

export async function syncInboxAssigneeByPhone(
  tenantId: string,
  phoneRaw: string,
  assignedTo: string,
  previousFollowupAssignee = "",
): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(phoneRaw);
    if (phones.length === 0) return { error: null };
    const supabase = createAdminSupabase();
    const now = new Date().toISOString();
    const listed = await supabase
      .from("whatsapp_conversations")
      .select("id, assigned_to")
      .eq("tenant_id", tenantId)
      .in("phone", phones);
    if (listed.error) return { error: listed.error.message };
    if (!listed.data?.length) return { error: null };
    const ids = listed.data
      .filter((row) =>
        shouldMirrorFollowupAssigneeToConversation(
          String(row.assigned_to ?? ""),
          previousFollowupAssignee,
        ),
      )
      .map((row) => String(row.id))
      .filter(Boolean);
    if (ids.length === 0) return { error: null };
    const updated = await supabase
      .from("whatsapp_conversations")
      .update({ assigned_to: assignedTo, updated_at: now })
      .in("id", ids);
    if (updated.error) return { error: updated.error.message };
    return { error: null };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo espejar el responsable al Inbox.",
    };
  }
}

/** Inbox → CRM: refleja responsable/etapa en seguimientos abiertos del mismo celular. */

