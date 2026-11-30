"use client";

import type { WhatsAppActionState } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { area, btnDark, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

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
      <div className="grid gap-1.5 sm:grid-cols-3">
        <label className="grid gap-0.5">
          <span className={labelCap}>Nombre</span>
          <input
            name="name"
            required
            pattern="[a-z0-9_]{2,64}"
            defaultValue="saludo_compruki"
            placeholder="saludo_compruki"
            className={ctrl}
          />
        </label>
        <label className="grid gap-0.5">
          <span className={labelCap}>Categoría</span>
          <select name="category" defaultValue="UTILITY" className={ctrl}>
            <option value="UTILITY">UTILITY</option>
            <option value="MARKETING">MARKETING</option>
          </select>
        </label>
        <label className="grid gap-0.5">
          <span className={labelCap}>Idioma</span>
          <select name="language" defaultValue="es" className={ctrl}>
            <option value="es">es</option>
            <option value="es_CO">es_CO</option>
            <option value="en_US">en_US</option>
          </select>
        </label>
      </div>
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
      {draftPositions.length > 0 ? (
        <div className="grid gap-1.5 sm:grid-cols-2">
          {draftPositions.map((position) => (
            <label key={position} className="grid gap-0.5">
              <span className={labelCap}>Ejemplo {`{{${position}}}`}</span>
              <input
                name={`example_${position}`}
                required
                defaultValue={position === 1 ? "Leidy" : `Ejemplo ${position}`}
                className={ctrl}
              />
            </label>
          ))}
        </div>
      ) : null}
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