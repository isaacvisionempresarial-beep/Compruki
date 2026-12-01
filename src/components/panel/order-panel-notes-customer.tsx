"use client";

import { useState } from "react";
import { customerMessage, whatsAppHref, type StoreOrder } from "@/lib/store-order";
import { CustomerNotice } from "@/components/panel/order-panel-customer-notice";
import { CustomerNoteActions } from "@/components/panel/order-panel-notes-customer-actions";
import { CustomerNoteField } from "@/components/panel/order-panel-notes-customer-field";
import { copyCustomerNoteText } from "@/components/panel/order-panel-notes-customer-copy";

export function CustomerNote({ order }: { order: StoreOrder }) {
  const text = customerMessage(order); const href = whatsAppHref(order.phone, text);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  return (
    <div className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cliente</p>
      <CustomerNoteField order={order} text={text} />
      <CustomerNoteActions orderNumber={order.number} href={href} copied={copied} onCopy={() => copyCustomerNoteText(order.id, text, setCopied)} />
      <CustomerNotice order={order} />
    </div>
  );
}
