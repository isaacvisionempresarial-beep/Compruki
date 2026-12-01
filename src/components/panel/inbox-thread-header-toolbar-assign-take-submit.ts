import type { FormEvent } from "react";
import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";

type ConfirmArgs = Parameters<typeof confirmInboxAssignChange>[0];

export function takeSubmitHandler(args: Omit<ConfirmArgs, "mode">) {
  return (event: FormEvent<HTMLFormElement>) => {
    if (!confirmInboxAssignChange({ mode: "take", ...args })) {
      event.preventDefault();
    }
  };
}
