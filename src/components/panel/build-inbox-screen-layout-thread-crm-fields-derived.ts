import type { InboxThreadCrmProps } from "@/components/panel/inbox-thread-props-crm";
import { inboxThreadCrmActiveFields } from "@/components/panel/build-inbox-screen-layout-thread-crm-fields-active";
import { inboxThreadCrmActionFields } from "@/components/panel/build-inbox-screen-layout-thread-crm-fields-actions";
import type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";

export function buildInboxThreadCrmProps(input: BuildInboxScreenLayoutThreadCrmInput): InboxThreadCrmProps {
  return {
    ...inboxThreadCrmActionFields(input),
    ...inboxThreadCrmActiveFields({ activeThread: input.activeThread }),
  };
}
