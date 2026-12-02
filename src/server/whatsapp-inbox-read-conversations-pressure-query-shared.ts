import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";

export const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type BaseQuery = (cols?: string) => any;

export type PressureQueryRunInput = {
  base: BaseQuery; filter: InboxPressureFilter; actorUserId: string; windowClosedAt: string;
  urgentBefore: string; ascending: boolean; capped: number;
  first: { data: unknown; error: { message: string } | null }; };

export function pressureQueryHardError(message: string) {
  return MISSING_TABLE.test(message) || /bot_mode|bot_handoff/i.test(message); }
