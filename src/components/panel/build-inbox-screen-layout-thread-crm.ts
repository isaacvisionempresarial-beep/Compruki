"use client";

import { buildInboxScreenLayoutThreadCrmFields } from "@/components/panel/build-inbox-screen-layout-thread-crm-fields";
import type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";
import type { InboxThreadCrmProps } from "@/components/panel/inbox-thread-props-crm";

export type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";

export function buildInboxScreenLayoutThreadCrm(
  input: BuildInboxScreenLayoutThreadCrmInput,
): InboxThreadCrmProps {
  return buildInboxScreenLayoutThreadCrmFields(input); }
