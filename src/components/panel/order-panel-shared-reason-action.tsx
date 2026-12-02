"use client";

import { useState } from "react";
import { ReasonActionForm } from "@/components/panel/order-panel-shared-reason-action-form";
import { reasonActionStatus } from "@/components/panel/order-panel-shared-reason-action-status";
import type { ReasonActionProps } from "@/components/panel/order-panel-shared-reason-action-props";

export function ReasonAction(props: ReasonActionProps) {
  const [reason, setReason] = useState(""); const spoken = reason.trim().replace(/\s+/g, " "); const canApply = Boolean(spoken) && spoken.length <= 160;
  return <ReasonActionForm {...props} reason={reason} setReason={setReason} spoken={spoken} canApply={canApply} status={reasonActionStatus(props.item.id) ?? undefined} />;
}
