import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { normalizeWaPhone } from "@/server/whatsapp/connection";

export function phoneCandidates(phoneRaw: string): string[] {
  const waPhone = normalizeWaPhone(phoneRaw) || normalizeCrmPhone(phoneRaw);
  if (!waPhone) return [];
  const candidates = new Set<string>([waPhone]);
  if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
  if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  return [...candidates];
}

export type SyncResult = { error: string | null };
