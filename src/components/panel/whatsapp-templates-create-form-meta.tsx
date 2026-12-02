"use client";

import { ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppTemplatesCreateMetaSelects } from "@/components/panel/whatsapp-templates-create-form-meta-selects";
export { WhatsAppTemplatesCreateExamples } from "@/components/panel/whatsapp-templates-create-form-meta-examples";

export function WhatsAppTemplatesCreateMetaFields() {
  return (
    <div className="grid gap-1.5 sm:grid-cols-3"><label className="grid gap-0.5"><span className={labelCap}>Nombre</span>
        <input name="name" required pattern="[a-z0-9_]{2,64}" defaultValue="saludo_compruki" placeholder="saludo_compruki" className={ctrl} />
      </label>
      <WhatsAppTemplatesCreateMetaSelects />
    </div>
  );
}
