import { normalizePriority, type FollowupPriority } from "@/server/followups-core";

export function buildFollowupMetaPatch(input: {
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
  note?: string;
}): { error: string | null; patch: Record<string, unknown> } {
  const patch: Record<string, unknown> = {};
  if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
  if (input.priority !== undefined) patch.priority = normalizePriority(input.priority);
  if (input.note !== undefined) {
    const raw = input.note.trim().replace(/\s+/g, " ").slice(0, 400);
    const greetingOnly =
      /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(raw);
    const note = !raw || raw.length < 4 || greetingOnly ? "Seguimiento WhatsApp" : raw;
    patch.note = note;
  }
  if (input.dueAt !== undefined) {
    if (!input.dueAt || !input.dueAt.trim()) {
      patch.due_at = null;
    } else {
      const iso = new Date(input.dueAt).toISOString();
      if (Number.isNaN(Date.parse(iso))) return { error: "Fecha de vencimiento inválida.", patch: {} };
      patch.due_at = iso;
    }
  }
  return { error: null, patch };
}