import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { btnDark, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppSendTestFormFields } from "@/components/panel/whatsapp-send-test-panel-form-fields";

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

      <WhatsAppSendTestFormFields templates={templates} />

      <button type="submit" disabled={sending || !connection.env.ready} className={btnDark}>
        {sending ? "Enviando…" : "Enviar prueba"}
      </button>
    </form>
  );
}
