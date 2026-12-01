import type { InboxThreadComposerDraftProps } from "@/components/panel/inbox-thread-props-composer-draft";
import type { InboxThreadComposerMessagesProps } from "@/components/panel/inbox-thread-props-composer-messages";

/** Lista de mensajes y compositor del hilo activo. */
export type InboxThreadComposerProps = InboxThreadComposerMessagesProps & InboxThreadComposerDraftProps;

export type { InboxThreadComposerDraftProps } from "@/components/panel/inbox-thread-props-composer-draft";
export type { InboxThreadComposerMessagesProps } from "@/components/panel/inbox-thread-props-composer-messages";