import type { useInboxActions } from "@/components/panel/use-inbox-actions";
import {
  INBOX_SCREEN_SESSION_ACTION_KEYS,
  type InboxScreenSessionActionKey,
} from "@/components/panel/use-inbox-screen-session-actions-pick-keys";

type InboxActions = ReturnType<typeof useInboxActions>;

export function pickInboxScreenSessionActions(actions: InboxActions) {
  return Object.fromEntries(
    INBOX_SCREEN_SESSION_ACTION_KEYS.map((key) => [key, actions[key]]),
  ) as Pick<InboxActions, InboxScreenSessionActionKey>;
}
