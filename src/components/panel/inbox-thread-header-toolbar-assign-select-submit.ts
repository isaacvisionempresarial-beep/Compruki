import type { FormEvent } from "react";
import { confirmInboxAssignChange } from "@/components/panel/inbox-thread-header-toolbar-assign-confirm";

type ConfirmArgs = Parameters<typeof confirmInboxAssignChange>[0];

export function changeSubmitHandler(args: Omit<ConfirmArgs, "mode" | "previousAssigneeId">, current: string | null | undefined) {
  return (event: FormEvent<HTMLFormElement>) => {
    const next = String(new FormData(event.currentTarget).get("assignedTo") || "");
    if (!current || current === next) return;
    if (!confirmInboxAssignChange({ mode: "change", previousAssigneeId: current, ...args })) {
      event.preventDefault();
    }
  };
}
