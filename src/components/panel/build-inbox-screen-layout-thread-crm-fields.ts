import { buildInboxThreadCrmProps } from "@/components/panel/build-inbox-screen-layout-thread-crm-fields-derived";
import type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";

export function buildInboxScreenLayoutThreadCrmFields(input: BuildInboxScreenLayoutThreadCrmInput) {
  return buildInboxThreadCrmProps(input);
}