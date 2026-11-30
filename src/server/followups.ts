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

function missingTable(message: string) {
  return (
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    message.includes("followup_tasks")
  );
}

function missingStageColumn(message: string) {
  return (
    message.includes("stage") &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}

function missingCrmProColumn(message: string) {
  return (
    /(assigned_to|due_at|priority)/i.test(message) &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}

function normalizePriority(value: string | null | undefined): FollowupPriority {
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

function mapRow(row: Record<string, unknown>): FollowupTask {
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

const SELECT_PRO =
  "id, phone, customer_name, order_number, note, stage, status, assigned_to, due_at, priority, created_by, resolved_by, resolved_at, created_at";

const SELECT_STAGE =
  "id, phone, customer_name, order_number, note, stage, status, created_by, resolved_by, resolved_at, created_at";

const SELECT_LEGACY =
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

function sortOpenFollowups(rows: FollowupTask[]): FollowupTask[] {
  const today = new Date().toISOString().slice(0, 10);
  return [...rows].sort((a, b) => compareOpenFollowupsByUrgency(a, b, today));
}

function dayAfter(isoDay: string) {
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

/** Conteos CRM del home/badge: exactos en DB (no limitados al tope 400 del listado). */
export async function countOpenFollowupOps(actorUserId = ""): Promise<OpenFollowupOpsCounts> {
  const empty: OpenFollowupOpsCounts = { open: 0, overdue: 0, today: 0, high: 0, mine: 0 };
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = dayAfter(today);
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const openBase = () =>
      supabase
        .from("followup_tasks")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .eq("status", "open");

    const [open, overdue, dueToday, high, mine] = await Promise.all([
      openBase(),
      openBase().not("due_at", "is", null).lt("due_at", today),
      openBase().gte("due_at", today).lt("due_at", tomorrow),
      openBase().eq("priority", "high"),
      actorUserId ? openBase().eq("assigned_to", actorUserId) : Promise.resolve({ count: 0, error: null as null }),
    ]);

    if (!open.error && !overdue.error && !dueToday.error && !high.error && !mine.error) {
      return {
        open: open.count ?? 0,
        overdue: overdue.count ?? 0,
        today: dueToday.count ?? 0,
        high: high.count ?? 0,
        mine: mine.count ?? 0,
      };
    }

    if (
      (open.error && missingCrmProColumn(open.error.message)) ||
      (overdue.error && missingCrmProColumn(overdue.error.message)) ||
      (dueToday.error && missingCrmProColumn(dueToday.error.message)) ||
      (high.error && missingCrmProColumn(high.error.message)) ||
      (mine.error && missingCrmProColumn(mine.error.message))
    ) {
      const rows = await listOpenFollowups(400).catch(() => [] as FollowupTask[]);
      return {
        open: rows.length,
        overdue: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
        today: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
        high: rows.filter((task) => task.priority === "high").length,
        mine: actorUserId ? rows.filter((task) => task.assignedTo === actorUserId).length : 0,
      };
    }
  } catch {
    /* empty abajo */
  }
  return empty;
}

/** Conteo de abiertos vencidos; intenta count exacto en DB y cae al listado urgente. */
export async function countOverdueOpenFollowups(limit = 400): Promise<number> {
  const counts = await countOpenFollowupOps().catch(() => null);
  if (counts) return counts.overdue;
  const today = new Date().toISOString().slice(0, 10);
  const rows = await listOpenFollowups(limit).catch(() => [] as FollowupTask[]);
  return rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length;
}

/** Seguimientos abiertos por urgencia (vencido → hoy → alta). Tope operativo 400. */
export async function listOpenFollowups(limit = 200): Promise<FollowupTask[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const capped = Math.min(400, Math.max(1, limit));
    const today = new Date().toISOString().slice(0, 10);
    const tomorrow = dayAfter(today);

    const openPro = () =>
      supabase
        .from("followup_tasks")
        .select(SELECT_PRO)
        .eq("tenant_id", tenantId)
        .eq("status", "open");

    const [overdue, dueToday, high, recent] = await Promise.all([
      openPro().not("due_at", "is", null).lt("due_at", today).order("due_at", { ascending: true }).limit(capped),
      openPro()
        .gte("due_at", today)
        .lt("due_at", tomorrow)
        .order("due_at", { ascending: true })
        .limit(capped),
      openPro().eq("priority", "high").order("created_at", { ascending: false }).limit(capped),
      openPro().order("created_at", { ascending: false }).limit(capped),
    ]);

    const proError =
      overdue.error || dueToday.error || high.error || recent.error
        ? overdue.error || dueToday.error || high.error || recent.error
        : null;

    if (!proError) {
      const mapRows = (data: unknown[] | null) =>
        (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
      return mergeOpenFollowupBuckets(
        [mapRows(overdue.data), mapRows(dueToday.data), mapRows(high.data), mapRows(recent.data)],
        capped,
        today,
      );
    }

    if (proError && missingCrmProColumn(proError.message)) {
      const withStage = await supabase
        .from("followup_tasks")
        .select(SELECT_STAGE)
        .eq("tenant_id", tenantId)
        .eq("status", "open")
        .order("created_at", { ascending: false })
        .limit(capped);
      if (!withStage.error && withStage.data) {
        return sortOpenFollowups(withStage.data.map((row) => mapRow(row as Record<string, unknown>)));
      }
      if (withStage.error && missingStageColumn(withStage.error.message)) {
        const legacy = await supabase
          .from("followup_tasks")
          .select(SELECT_LEGACY)
          .eq("tenant_id", tenantId)
          .eq("status", "open")
          .order("created_at", { ascending: false })
          .limit(capped);
        if (legacy.error || !legacy.data) return [];
        return sortOpenFollowups(legacy.data.map((row) => mapRow(row as Record<string, unknown>)));
      }
    }

    return [];
  } catch {
    return [];
  }
}

export async function countOpenFollowupsByPhone(): Promise<Record<string, number>> {
  const open = await listOpenFollowups(400);
  const counts: Record<string, number> = {};
  for (const task of open) {
    const phone = normalizeCrmPhone(task.phone);
    if (!phone) continue;
    counts[phone] = (counts[phone] ?? 0) + 1;
  }
  return counts;
}

/** Si el contacto responde, avanza Lead/Contactar/En espera → Negociación. */
export async function advancePipelineOnCustomerReply(input: {
  tenantId: string;
  phone: string;
}) {
  const phones = phoneCandidates(input.phone);
  if (phones.length === 0) return;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  await supabase
    .from("whatsapp_conversations")
    .update({ pipeline_stage: "negociacion", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .in("phone", phones)
    .in("pipeline_stage", ["nuevo", "contactar", "espera"]);

  await supabase
    .from("followup_tasks")
    .update({ stage: "negociacion", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", phones)
    .in("stage", ["nuevo", "contactar", "espera"]);
}

/** Si escribimos primero, Lead/Contactar → En espera. */
export async function advancePipelineOnOperatorOutbound(input: {
  tenantId: string;
  phone: string;
}) {
  const phones = phoneCandidates(input.phone);
  if (phones.length === 0) return;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  await supabase
    .from("whatsapp_conversations")
    .update({ pipeline_stage: "espera", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .in("phone", phones)
    .in("pipeline_stage", ["nuevo", "contactar"]);

  await supabase
    .from("followup_tasks")
    .update({ stage: "espera", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", phones)
    .in("stage", ["nuevo", "contactar"]);
}

/** Crea Lead solo si no hay seguimiento abierto para ese celular (webhook Inbox → CRM). */
export async function ensureLeadFromInbound(input: {
  tenantId: string;
  phone: string;
  customerName?: string;
  preview?: string;
}): Promise<{ created: boolean }> {
  const phone = normalizeCrmPhone(input.phone);
  const waPhone = normalizeWaPhone(input.phone) || phone;
  if (phone.length < 7 && (!waPhone || waPhone.length < 7)) return { created: false };

  const candidates = new Set<string>();
  if (phone) candidates.add(phone);
  if (waPhone) {
    candidates.add(waPhone);
    if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
    if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  }

  try {
    const supabase = createAdminSupabase();
    const { data: existing } = await supabase
      .from("followup_tasks")
      .select("id, phone")
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", [...candidates])
      .limit(1);

    await advancePipelineOnCustomerReply({
      tenantId: input.tenantId,
      phone: phone.length >= 7 ? phone : waPhone!,
    }).catch(() => undefined);

    if (existing && existing.length > 0) return { created: false };

    // No usar saludos cortos ("Hola", "Hols", etc.) como nota CRM permanente.
    const preview = (input.preview?.trim() || "").replace(/\s+/g, " ").slice(0, 400);
    const greetingOnly = /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(
      preview,
    );
    const note =
      !preview || preview.length < 8 || greetingOnly
        ? "Mensaje entrante por WhatsApp"
        : preview;
    const result = await createFollowup({
      phone: phone.length >= 7 ? phone : waPhone!,
      customerName: (input.customerName || "").trim().slice(0, 120),
      note,
      stage: "nuevo",
      priority: "normal",
      createdBy: "whatsapp-inbound",
    });
    return { created: !result.error };
  } catch {
    return { created: false };
  }
}

function phoneCandidates(phoneRaw: string): string[] {
  const waPhone = normalizeWaPhone(phoneRaw) || normalizeCrmPhone(phoneRaw);
  if (!waPhone) return [];
  const candidates = new Set<string>([waPhone]);
  if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
  if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  return [...candidates];
}

type SyncResult = { error: string | null };

async function syncInboxStageByPhone(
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

async function syncInboxAssigneeByPhone(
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
export async function syncOpenFollowupsFromConversation(input: {
  tenantId: string;
  phone: string;
  assignedTo?: string;
  stage?: FollowupStageId;
  /** Dueño previo del chat; con assignScope soft solo se tocan libres o de este dueño. */
  previousAssignedTo?: string;
  assignScope?: "all" | "soft";
  /** Etapa previa del chat; con stageScope soft solo se tocan seguimientos en esa etapa. */
  previousStage?: FollowupStageId;
  stageScope?: "all" | "soft";
}): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(input.phone);
    if (phones.length === 0) return { error: null };

    const patch: Record<string, unknown> = {};
    if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
    if (input.stage && isFollowupStageId(input.stage)) patch.stage = input.stage;
    if (Object.keys(patch).length === 0) return { error: null };

    const supabase = createAdminSupabase();
    const softAssign =
      input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
    const softStage =
      Boolean(input.stage && isFollowupStageId(input.stage)) &&
      (input.stageScope ?? "all") === "soft";

    if (softAssign || softStage) {
      const listed = await supabase
        .from("followup_tasks")
        .select("id, assigned_to, stage")
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", phones);
      if (listed.error) {
        if (missingCrmProColumn(listed.error.message) && patch.stage && !softStage) {
          const fallback = await supabase
            .from("followup_tasks")
            .update({ stage: patch.stage })
            .eq("tenant_id", input.tenantId)
            .eq("status", "open")
            .in("phone", phones);
          if (fallback.error) return { error: fallback.error.message };
          return { error: null };
        }
        return { error: listed.error.message };
      }
      const prevAssignee = input.previousAssignedTo ?? "";
      const prevStage = input.previousStage ?? "nuevo";
      const ids = (listed.data ?? [])
        .filter((row) => {
          if (
            softAssign &&
            !shouldInheritConversationAssignee(String(row.assigned_to ?? ""), prevAssignee)
          ) {
            return false;
          }
          if (
            softStage &&
            !shouldInheritConversationStage(String(row.stage ?? ""), prevStage)
          ) {
            return false;
          }
          return true;
        })
        .map((row) => String(row.id))
        .filter(Boolean);
      if (ids.length === 0) return { error: null };
      const withPro = await supabase.from("followup_tasks").update(patch).in("id", ids);
      if (withPro.error && missingCrmProColumn(withPro.error.message) && patch.stage) {
        const fallback = await supabase
          .from("followup_tasks")
          .update({ stage: patch.stage })
          .in("id", ids);
        if (fallback.error) return { error: fallback.error.message };
        return { error: null };
      }
      if (withPro.error) return { error: withPro.error.message };
      return { error: null };
    }

    const withPro = await supabase
      .from("followup_tasks")
      .update(patch)
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", phones);

    if (withPro.error && missingCrmProColumn(withPro.error.message) && patch.stage) {
      const fallback = await supabase
        .from("followup_tasks")
        .update({ stage: patch.stage })
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", phones);
      if (fallback.error) return { error: fallback.error.message };
      return { error: null };
    }
    if (withPro.error) return { error: withPro.error.message };
    return { error: null };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo espejar el chat al CRM.",
    };
  }
}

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
