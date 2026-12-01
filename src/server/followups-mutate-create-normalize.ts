import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { normalizePriority, type FollowupPriority } from "@/server/followups-core";

export type FollowupCreateInput = {
  phone: string; customerName: string; orderNumber?: string; note: string; createdBy: string; stage?: FollowupStageId; assignedTo?: string; dueAt?: string | null; priority?: FollowupPriority;
};

export function normalizeFollowupInput(input: FollowupCreateInput) {
  const phone = normalizeCrmPhone(input.phone), note = input.note.trim().replace(/\s+/g, " ").slice(0, 400);
  const stage = normalizeFollowupStage(input.stage ?? "nuevo"), assignedTo = (input.assignedTo ?? "").trim().slice(0, 80);
  const priority = normalizePriority(input.priority);
  const dueAt = input.dueAt?.trim() ? new Date(input.dueAt).toISOString() : null;
  if (phone.length < 7) return { error: "Falta un teléfono válido del pedido.", values: null };
  if (note.length < 4) return { error: "Escribe una nota corta para el seguimiento.", values: null };
  if (dueAt && Number.isNaN(Date.parse(dueAt))) return { error: "Fecha de vencimiento inválida.", values: null };
  return { error: null, values: { phone, note, stage, assignedTo, dueAt, priority } };
}
