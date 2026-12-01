"use client";

import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";
import type { BuildInboxScreenActiveThreadUiFromPartsArgs } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-args";
import { buildInboxScreenActiveThreadUiFields } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-fields";

export type { BuildInboxScreenActiveThreadUiFromPartsArgs } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-args";

export function buildInboxScreenActiveThreadUiFromParts(
  args: BuildInboxScreenActiveThreadUiFromPartsArgs,
): UseInboxScreenActiveThreadUiInput {
  return buildInboxScreenActiveThreadUiFields(args);
}
