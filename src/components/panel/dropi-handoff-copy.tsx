"use client";

import { useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import { DropiCopyStatus } from "@/components/panel/dropi-handoff-copy-status";
import { DropiCopyNav } from "@/components/panel/dropi-handoff-copy-nav";
import { DropiCopyText } from "@/components/panel/dropi-handoff-copy-text";

export function DropiCopy({ order }: { order: StoreOrder }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  return (
    <div className="mt-3 grid gap-3">
      <DropiCopyText order={order} />
      <DropiCopyNav order={order} copied={copied} setCopied={setCopied} />
      <DropiCopyStatus copied={copied} />
    </div>
  );
}
