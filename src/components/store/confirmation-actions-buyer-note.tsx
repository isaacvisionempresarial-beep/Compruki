"use client";

import { useActionState, useState } from "react";
import { validateBuyerNote } from "@/lib/store-order";
import { saveBuyerNoteAction } from "@/server/customer-lookup";
import { noteInitial } from "@/components/store/confirmation-shared";
import { CustomerBuyerNoteTools } from "@/components/store/confirmation-actions-buyer-note-tools";
import { CustomerBuyerNotePreview } from "@/components/store/confirmation-actions-buyer-note-preview";

export function CustomerBuyerNote({ orderId, token, note }: { orderId: string; token: string; note: string }) {
  const [state, action, pending] = useActionState(saveBuyerNoteAction, noteInitial), [value, setValue] = useState(note);
  const checked = validateBuyerNote(value), next = checked.value ?? "", canSave = !checked.error && next !== (validateBuyerNote(note).value ?? "");

  return (
    <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={orderId} /><input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
      <label className="mt-0.5 block text-sm font-semibold" htmlFor="buyer-note">Aviso para la tienda
        <textarea id="buyer-note" name="buyerNote" rows={3} maxLength={160} value={value} onChange={(event) => setValue(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm font-normal leading-5 focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none" />
      </label>
      <p className="mt-1 text-xs leading-5 text-muted">Opcional. Hasta 160 caracteres. Vacío: se quita. Dejarlo no cobra. El total guardado no cambia.</p>
      {canSave ? <CustomerBuyerNotePreview next={next} /> : null}
      <CustomerBuyerNoteTools pending={pending} canSave={canSave} error={state.error} />
    </form>
  );
}
