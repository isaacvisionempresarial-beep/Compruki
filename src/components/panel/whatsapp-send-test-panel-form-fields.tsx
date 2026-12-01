import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import { area, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppSendTestFormFields({ templates }: { templates: WhatsAppTemplateRow[] }) {
  return (
    <>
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
    </>
  );
}
