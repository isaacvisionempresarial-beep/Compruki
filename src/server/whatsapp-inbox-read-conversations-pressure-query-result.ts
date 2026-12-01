import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";
import {
  pressureQueryHardError,
  runPressureQueryWithBotFallback,
} from "@/server/whatsapp-inbox-read-conversations-pressure-query-run";

const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;

type BaseQuery = (cols?: string) => any;

export async function runInboxPressureConversationQueryResult(input: {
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
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    return runPressureQueryWithBotFallback({
      base,
      filter,
      actorUserId,
      windowClosedAt,
      urgentBefore,
      ascending,
      capped,
      first,
    });
  }
  if (first.error) {
    if (pressureQueryHardError(first.error.message)) return [];
    throw new Error(first.error.message);
  }
  return runPressureQueryWithBotFallback({
    base,
    filter,
    actorUserId,
    windowClosedAt,
    urgentBefore,
    ascending,
    capped,
    first: { data: first.data, error: null },
  });
}
