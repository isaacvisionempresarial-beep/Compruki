import type { InboxComposerProps } from "@/components/panel/inbox-composer-props";

export type InboxComposerFormProps = Omit<InboxComposerProps, "customerWindow" | "businessPhoneLabel">;