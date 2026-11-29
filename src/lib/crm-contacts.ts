import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import {
  followupStageLabel,
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export type CrmContact = {
  phone: string;
  customerName: string;
  city: string;
  orderCount: number;
  latestOrderNumber: string;
  latestStatus: OrderStatus;
  latestStatusLabel: string;
  latestAt: string;
  openFollowups: number;
};

/** Normaliza teléfono para agrupar contactos de pedidos. */
export function normalizeCrmPhone(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}

/**
 * Meta guarda el wa_id con 57 y los pedidos suelen ir en 10 dígitos.
 * Coincide solo cuando ambos quedan en los mismos 10.
 */
export function phonesMatchLast10(left: string, right: string) {
  const a = normalizeCrmPhone(left);
  const b = normalizeCrmPhone(right);
  return a.length === 10 && a === b;
}

export type PhoneOrderChip = {
  number: string;
  statusLabel: string;
  totalLabel: string;
};

/** Pedidos recientes del mismo celular (últimos 10 dígitos), del más nuevo al más viejo. */
export function recentOrdersForPhone(
  orders: Array<Pick<StoreOrder, "number" | "phone" | "status" | "total" | "createdAt">>,
  phone: string,
  limit = 3,
): { shown: PhoneOrderChip[]; extra: number } {
  if (normalizeCrmPhone(phone).length !== 10) return { shown: [], extra: 0 };
  const matched = orders
    .filter((order) => phonesMatchLast10(order.phone, phone))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const shown = matched.slice(0, Math.max(0, limit)).map((order) => ({
    number: order.number,
    statusLabel: STATUS_LABEL[order.status] ?? order.status,
    totalLabel: formatCop(order.total),
  }));
  return { shown, extra: Math.max(0, matched.length - shown.length) };
}

export type PhoneFollowupChip = {
  id: string;
  note: string;
  stage: FollowupStageId;
  stageLabel: string;
  dueAt: string | null;
  dueLabel: string;
  priority: "low" | "normal" | "high";
  assignedTo: string;
  orderNumber: string;
  overdue: boolean;
  dueToday: boolean;
  high: boolean;
  openCount: number;
};

type FollowupChipSource = {
  id: string;
  phone: string;
  note: string;
  stage: string;
  dueAt: string | null;
  priority: string;
  assignedTo?: string;
  orderNumber?: string;
  status: string;
  createdAt: string;
};

function followupDueLabel(dueAt: string | null, today: string, overdue: boolean) {
  if (!dueAt) return "";
  const day = dueAt.slice(0, 10);
  if (overdue) return "vencido";
  if (day === today) return "hoy";
  return day.slice(5).replace("-", "/");
}

function chipFromFollowupTask(
  task: FollowupChipSource,
  openCount: number,
  today: string,
): PhoneFollowupChip {
  const dueDay = task.dueAt?.slice(0, 10) || "";
  const overdue = Boolean(dueDay && dueDay < today);
  const stage = normalizeFollowupStage(task.stage) as FollowupStageId;
  const note = task.note.trim().replace(/\s+/g, " ").slice(0, 400);
  const priority =
    task.priority === "high" ? "high" : task.priority === "low" ? "low" : "normal";
  return {
    id: task.id,
    note,
    stage,
    stageLabel: followupStageLabel(stage),
    dueAt: dueDay || null,
    dueLabel: followupDueLabel(task.dueAt, today, overdue),
    priority,
    assignedTo: typeof task.assignedTo === "string" ? task.assignedTo.trim() : "",
    orderNumber: typeof task.orderNumber === "string" ? task.orderNumber.trim() : "",
    overdue,
    dueToday: Boolean(dueDay && dueDay === today),
    high: priority === "high",
    openCount,
  };
}

function rankOpenFollowupsForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today: string,
): FollowupChipSource[] {
  if (normalizeCrmPhone(phone).length !== 10) return [];
  const open = tasks.filter(
    (task) => task.status === "open" && phonesMatchLast10(task.phone, phone),
  );
  return [...open].sort((a, b) => compareOpenFollowupsByUrgency(a, b, today));
}

/** Orden operativo: vencido → hoy → alta → fecha cercana → más reciente. */
export function compareOpenFollowupsByUrgency(
  a: { dueAt: string | null; priority: string; createdAt: string },
  b: { dueAt: string | null; priority: string; createdAt: string },
  today = new Date().toISOString().slice(0, 10),
) {
  const aDue = a.dueAt?.slice(0, 10) || "";
  const bDue = b.dueAt?.slice(0, 10) || "";
  const aOver = Boolean(aDue && aDue < today);
  const bOver = Boolean(bDue && bDue < today);
  if (aOver !== bOver) return aOver ? -1 : 1;
  const aToday = aDue === today;
  const bToday = bDue === today;
  if (aToday !== bToday) return aToday ? -1 : 1;
  const aHigh = a.priority === "high";
  const bHigh = b.priority === "high";
  if (aHigh !== bHigh) return aHigh ? -1 : 1;
  if (aDue !== bDue) {
    if (!aDue) return 1;
    if (!bDue) return -1;
    return aDue.localeCompare(bDue);
  }
  return b.createdAt.localeCompare(a.createdAt);
}

/** Seguimientos abiertos del celular, urgentes primero (tope opcional). */
export function openFollowupChipsForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today = new Date().toISOString().slice(0, 10),
  limit = 8,
): PhoneFollowupChip[] {
  const ranked = rankOpenFollowupsForPhone(tasks, phone, today);
  if (!ranked.length) return [];
  const openCount = ranked.length;
  const max = Math.max(1, limit);
  return ranked.slice(0, max).map((task) => chipFromFollowupTask(task, openCount, today));
}

/** Seguimiento abierto más urgente del celular (vencido → alta → fecha). */
export function openFollowupChipForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today = new Date().toISOString().slice(0, 10),
): PhoneFollowupChip | null {
  return openFollowupChipsForPhone(tasks, phone, today, 1)[0] ?? null;
}

/** Índice teléfono (10 dígitos) → chip del seguimiento abierto más urgente. */
export function indexOpenFollowupChipsByPhone(
  tasks: FollowupChipSource[],
  today = new Date().toISOString().slice(0, 10),
): Record<string, PhoneFollowupChip> {
  const phones = new Set<string>();
  for (const task of tasks) {
    if (task.status !== "open") continue;
    const key = normalizeCrmPhone(task.phone);
    if (key.length === 10) phones.add(key);
  }
  const out: Record<string, PhoneFollowupChip> = {};
  for (const phone of phones) {
    const chip = openFollowupChipForPhone(tasks, phone, today);
    if (chip) out[phone] = chip;
  }
  return out;
}

function pinRankForCrmChip(chip: PhoneFollowupChip) {
  if (chip.overdue) return 0;
  if (chip.dueToday) return 1;
  if (chip.high) return 2;
  if (chip.dueAt) return 3;
  return 4;
}

/** Al reasignar el chat: solo hereda CRM libre o del dueño anterior (no roba a otro). */
export function shouldInheritConversationAssignee(
  followupAssignedTo: string,
  previousConversationAssignee: string,
) {
  const current = followupAssignedTo.trim();
  return !current || current === previousConversationAssignee.trim();
}

/** Al cambiar etapa del chat: solo mueve CRM que seguía en la etapa anterior del chat. */
export function shouldInheritConversationStage(
  followupStage: string,
  previousConversationStage: string,
) {
  return (
    normalizeFollowupStage(followupStage) === normalizeFollowupStage(previousConversationStage)
  );
}

/** CRM → Inbox: el chat hereda assignee solo si está libre o era del dueño previo del seguimiento. */
export function shouldMirrorFollowupAssigneeToConversation(
  conversationAssignee: string,
  previousFollowupAssignee: string,
) {
  const chat = conversationAssignee.trim();
  return !chat || chat === previousFollowupAssignee.trim();
}

/** CRM → Inbox: el chat hereda etapa solo si aún espejaba la etapa previa del seguimiento. */
export function shouldMirrorFollowupStageToConversation(
  conversationStage: string,
  previousFollowupStage: string,
) {
  return (
    normalizeFollowupStage(conversationStage) === normalizeFollowupStage(previousFollowupStage)
  );
}

/**
 * Celulares con CRM abierto que no están en la lista actual del Inbox
 * (p. ej. cayeron fuera del top-80 por inactividad). Prioriza vencidos → hoy → alta.
 */
export function missingCrmPhonesNotInList(
  chipsByPhone: Record<string, PhoneFollowupChip>,
  presentPhones: Iterable<string>,
  limit = 40,
): string[] {
  const present = new Set<string>();
  for (const raw of presentPhones) {
    const key = normalizeCrmPhone(raw);
    if (key.length === 10) present.add(key);
  }
  const max = Math.max(0, limit);
  return Object.entries(chipsByPhone)
    .filter(([phone]) => phone.length === 10 && !present.has(phone))
    .sort(([phoneA, a], [phoneB, b]) => {
      const rank = pinRankForCrmChip(a) - pinRankForCrmChip(b);
      if (rank !== 0) return rank;
      const due = (a.dueAt || "9999-99-99").localeCompare(b.dueAt || "9999-99-99");
      if (due !== 0) return due;
      return phoneA.localeCompare(phoneB);
    })
    .slice(0, max)
    .map(([phone]) => phone);
}

/**
 * Contactos derivados de pedidos (seguimiento del pedido, no difusión).
 * openByPhone: conteo de seguimientos abiertos por teléfono normalizado.
 */
export function buildCrmContacts(
  orders: StoreOrder[],
  openByPhone: Record<string, number> = {},
): CrmContact[] {
  const byPhone = new Map<string, CrmContact>();

  const sorted = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  for (const order of sorted) {
    const phone = normalizeCrmPhone(order.phone);
    if (phone.length < 7) continue;
    const existing = byPhone.get(phone);
    if (!existing) {
      byPhone.set(phone, {
        phone,
        customerName: order.customerName.trim() || "Sin nombre",
        city: order.city.trim(),
        orderCount: 1,
        latestOrderNumber: order.number,
        latestStatus: order.status,
        latestStatusLabel: STATUS_LABEL[order.status] ?? order.status,
        latestAt: order.createdAt,
        openFollowups: openByPhone[phone] ?? 0,
      });
      continue;
    }
    existing.orderCount += 1;
    if (order.createdAt > existing.latestAt) {
      existing.latestAt = order.createdAt;
      existing.latestOrderNumber = order.number;
      existing.latestStatus = order.status;
      existing.latestStatusLabel = STATUS_LABEL[order.status] ?? order.status;
      existing.customerName = order.customerName.trim() || existing.customerName;
      existing.city = order.city.trim() || existing.city;
    }
  }

  return [...byPhone.values()].sort((a, b) => {
    if (b.openFollowups !== a.openFollowups) return b.openFollowups - a.openFollowups;
    return b.latestAt.localeCompare(a.latestAt);
  });
}
