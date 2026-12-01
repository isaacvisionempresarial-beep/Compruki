import { cx } from "@/lib/cx";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { InboxAsideToolbarProps } from "@/components/panel/inbox-aside-toolbar-types";

export function InboxAsideToolbarUnread({ unreadTotal, readAction, markingRead }: Pick<InboxAsideToolbarProps, "unreadTotal" | "readAction" | "markingRead">) {
  if (unreadTotal <= 0) return null;
  return <form action={readAction}><button type="submit" disabled={markingRead} className={cx(btn, "w-full")}>{markingRead ? "…" : `Leídos (${unreadTotal})`}</button></form>;
}
