"use client";

import type { WhatsAppActionState } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { area, btnDark, labelCap } from "@/components/panel/whatsapp-screen-shared";
import {
  WhatsAppTemplatesCreateExamples,
  WhatsAppTemplatesCreateMetaFields,
} from "@/components/panel/whatsapp-templates-create-form-meta";

export function WhatsAppTemplatesCreateForm({
  connection,
  tplAction,
  tplBusy,
  tplState,
  listState,
  draftBody,
  setDraftBody,
  draftPositions,
}: {
  connection: WhatsAppConnectionState;
  tplAction: (payload: FormData) => void;
  tplBusy: boolean;
  tplState: WhatsAppActionState;
  listState: WhatsAppActionState;
  draftBody: string;
  setDraftBody: (value: string) => void;
  draftPositions: number[];
}) {
  return (
    <form action={tplAction} className="mt-2 grid gap-1.5">
      <WhatsAppTemplatesCreateMetaFields />
      <label className="grid gap-0.5">
        <span className={labelCap}>Texto</span>
        <textarea
          name="body"
          required
          rows={2}
          value={draftBody}
          onChange={(event) => setDraftBody(event.target.value)}
          className={area}
        />
        <span className="text-[10px] text-muted">
          Variables {"{{1}}"}… no al inicio ni al final.
        </span>
      </label>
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
