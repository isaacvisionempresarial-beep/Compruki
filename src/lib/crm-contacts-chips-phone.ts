import type { FollowupChipSource, PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { chipFromFollowupTask, rankOpenFollowupsForPhone } from "@/lib/crm-contacts-chips-urgency";

/** Seguimientos abiertos del celular, urgentes primero (tope opcional). */
export function openFollowupChipsForPhone(tasks: FollowupChipSource[], phone: string, today = new Date().toISOString().slice(0, 10), limit = 8): PhoneFollowupChip[] {
  const ranked = rankOpenFollowupsForPhone(tasks, phone, today);
  return ranked.slice(0, Math.max(1, limit)).map((task) => chipFromFollowupTask(task, ranked.length, today));
}

/** Seguimiento abierto más urgente del celular (vencido → alta → fecha). */
export function openFollowupChipForPhone(tasks: FollowupChipSource[], phone: string, today = new Date().toISOString().slice(0, 10)): PhoneFollowupChip | null {
  return openFollowupChipsForPhone(tasks, phone, today, 1)[0] ?? null;
}
