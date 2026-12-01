import { inboxDeliveryMark } from "@/components/panel/inbox-delivery-mark";
import { inboxThreadComposerActiveFields } from "@/components/panel/build-inbox-screen-layout-thread-composer-fields-active";
import { inboxThreadComposerSessionFields } from "@/components/panel/build-inbox-screen-layout-thread-composer-fields-session";
import type { InboxThreadComposerProps } from "@/components/panel/inbox-thread-props-composer";
import type { BuildInboxScreenLayoutThreadComposerInput } from "@/components/panel/build-inbox-screen-layout-thread-composer";

export function buildInboxScreenLayoutThreadComposerFields(
  input: BuildInboxScreenLayoutThreadComposerInput,
): InboxThreadComposerProps {
  return {
    deliveryMark: inboxDeliveryMark,
    ...inboxThreadComposerActiveFields(input),
    ...inboxThreadComposerSessionFields(input),
  };
}