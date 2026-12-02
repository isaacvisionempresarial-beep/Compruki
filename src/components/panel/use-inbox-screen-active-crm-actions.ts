"use client";

import { useInboxCrm } from "@/components/panel/use-inbox-crm";
import type { UseInboxScreenActiveCrmActionsInput } from "@/components/panel/use-inbox-screen-active-crm-actions-types";

export type { UseInboxScreenActiveCrmActionsInput } from "@/components/panel/use-inbox-screen-active-crm-actions-types";

export function useInboxScreenActiveCrmActions(input: UseInboxScreenActiveCrmActionsInput) { return useInboxCrm({ ...input }); }
