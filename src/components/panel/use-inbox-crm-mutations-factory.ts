"use client";

import { createInboxCrmFollowupHelpers } from "@/components/panel/use-inbox-crm-mutations-factory-create";
import { createInboxCrmMetaHelpers } from "@/components/panel/use-inbox-crm-mutations-factory-meta";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmMutations(input: CreateInboxCrmMutationsInput) {
  return {
    ...createInboxCrmFollowupHelpers(input),
    ...createInboxCrmMetaHelpers(input),
  };
}
