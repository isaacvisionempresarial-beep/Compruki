import {
  CONVERSATION_SELECT_BASIC,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";
import { applyPressurePredicates } from "@/server/whatsapp-inbox-read-conversations-pressure-filter";

const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

type BaseQuery = (cols?: string) => any;

export async function runPressureQueryWithBotFallback(input: {
  base: BaseQuery;
  filter: InboxPressureFilter;
  actorUserId: string;
  windowClosedAt: string;
  urgentBefore: string;
  ascending: boolean;
  capped: number;
  first: { data: unknown; error: { message: string } | null };
}): Promise<InboxConversation[]> {
  const { base, filter, actorUserId, windowClosedAt, urgentBefore, ascending, capped, first } = input;
  if (first.error) {
    if (filter === "bot") return [];
    let fallback = base(CONVERSATION_SELECT_BASIC);
    const retryFiltered = applyPressurePredicates(
      fallback,
      filter,
      actorUserId,
      windowClosedAt,
      urgentBefore,
      { includeBotCols: false },
    );
    if (!retryFiltered) return [];
    fallback = retryFiltered;
    const retry = await fallback.order("last_message_at", { ascending }).limit(capped);
    if (retry.error) {
      if (MISSING_TABLE.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}

export function pressureQueryHardError(message: string) {
  if (MISSING_TABLE.test(message) || /bot_mode|bot_handoff/i.test(message)) return true;
  return false;
}
