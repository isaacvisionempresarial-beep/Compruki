import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export function pickInboxActiveThreadPassthrough(input: UseInboxScreenActiveThreadInput) {
  return {
    phoneCopied: input.phoneCopied,
    copiedMsgId: input.copiedMsgId,
    brokenMediaIds: input.brokenMediaIds,
    setBrokenMediaIds: input.setBrokenMediaIds,
  };
}
