"use client";

import {
  WhatsAppTemplatesCreateExamples,
  WhatsAppTemplatesCreateMetaFields,
} from "@/components/panel/whatsapp-templates-create-form-meta";
import type { WhatsAppTemplatesCreateFormProps } from "@/components/panel/whatsapp-templates-create-form-props";
import { WhatsAppTemplatesCreateText } from "@/components/panel/whatsapp-templates-create-form-text";
import { btnDark } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesCreateForm({
  connection,
  tplAction,
  tplBusy,
  tplState,
  listState,
  draftBody,
  setDraftBody,
  draftPositions,
}: WhatsAppTemplatesCreateFormProps) {
  return (
    <form action={tplAction} className="mt-2 grid gap-1.5">
      <WhatsAppTemplatesCreateMetaFields />
      <WhatsAppTemplatesCreateText draftBody={draftBody} setDraftBody={setDraftBody} />
      <WhatsAppTemplatesCreateExamples draftPositions={draftPositions} />
      <button
        type="submit"
        disabled={tplBusy || !connection.env.ready || !connection.env.businessAccountId}
        className={btnDark}
      >
        {tplBusy ? "Enviando…" : "Enviar a aprobación"}
      </button>
      {tplState.error ? <p className="text-[11px] text-danger">{tplState.error}</p> : null}
      {tplState.ok ? <p className="text-[11px] text-success">{tplState.ok}</p> : null}
      {listState.ok ? <p className="text-[11px] text-success">{listState.ok}</p> : null}
    </form>
  );
}
