"use client";

import { customerMessage, type StoreOrder } from "@/lib/store-order";

export function MotivoMessagePreview({
  order,
  next,
  canSave,
  status,
  lead = "Si guardas, el mensaje para el cliente queda así. El total guardado no cambia.",
}: {
  order: StoreOrder;
  next: string;
  canSave: boolean;
  status?: StoreOrder["status"];
  lead?: string;
}) {
  if (!canSave || !next) return null;
  const text = customerMessage({ ...order, customerReason: next, ...(status ? { status } : {}) });
  return (
    <p className="text-sm leading-5 text-ink">
      {lead}
      <span className="mt-1 block font-normal text-muted">{text}</span>
    </p>
  );
}