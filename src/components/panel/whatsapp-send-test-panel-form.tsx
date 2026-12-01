import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { area, btnDark, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppSendTestForm({
  connection,
  templates,
  sendAction,
  sending,
}: {
  connection: WhatsAppConnectionState;
  templates: WhatsAppTemplateRow[];
  sendAction: (payload: FormData) => void;
  sending: boolean;
}) {
  return (
    <form action={sendAction} className="mt-2 grid gap-1.5">
      <div className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="grid gap-0.5">
          <span className={labelCap}>Celular</span>
          <input
            name="phone"
            required
            inputMode="tel"
            placeholder="573001112233"
            className={ctrl}
          />
        </label>
        <fieldset className="flex items-end gap-3 pb-0.5">
          <legend className="sr-only">Tipo</legend>
          <label className="flex items-center gap-1 text-[11px] font-semibold">
            <input type="radio" name="mode" value="text" defaultChecked />
            Texto
          </label>
          <label className="flex items-center gap-1 text-[11px] font-semibold">
            <input type="radio" name="mode" value="template" />
            Plantilla
          </label>
        </fieldset>
      </div>

      <label className="grid gap-0.5">
        <span className={labelCap}>Texto</span>
        <textarea
          name="body"
          rows={2}
          placeholder="Hola, te escribimos desde Compruki…"
          className={area}
        />
      </label>

      <div className="grid gap-1.5 sm:grid-cols-3">
        <label className="grid gap-0.5 sm:col-span-1">
          <span className={labelCap}>Plantilla</span>
          <input
            name="templateName"
            placeholder="hello_world"
            className={ctrl}
            list="wa-templates"
          />
          <datalist id="wa-templates">
            {templates.map((t) => (
              <option key={`${t.name}-${t.language}`} value={t.name}>
                {t.language} · {t.status}
              </option>
            ))}
          </datalist>
        </label>
        <label className="grid gap-0.5">
          <span className={labelCap}>Idioma</span>
          <input name="language" defaultValue="es" placeholder="es" className={ctrl} />
        </label>
        <label className="grid gap-0.5">
          <span className={labelCap}>Vars |</span>
          <input
            name="templateValues"
            placeholder="Juan|Pedido 1234"
            className={ctrl}
          />
        </label>
      </div>

      <button type="submit" disabled={sending || !connection.env.ready} className={btnDark}>
        {sending ? "Enviando…" : "Enviar prueba"}
      </button>
    </form>
  );
}
