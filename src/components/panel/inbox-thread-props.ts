import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxThreadComposerProps } from "@/components/panel/inbox-thread-props-composer";
import type { InboxThreadCrmProps } from "@/components/panel/inbox-thread-props-crm";

/** Props del hilo activo (sin envoltorio de panel ni `active` obligatorio). */
export type InboxThreadBodyProps = InboxThreadCrmProps & InboxThreadComposerProps;

export type InboxThreadActiveProps = InboxThreadBodyProps & {
  active: InboxConversation;
};

export type InboxThreadPanelProps = InboxThreadBodyProps & {
  activeId: string | null;
  mobilePane: "list" | "thread";
  active: InboxConversation | null;
};