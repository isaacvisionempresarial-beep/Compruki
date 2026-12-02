"use client";

import { ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesCreateMetaSelects() {
  return (
    <>
      <label className="grid gap-0.5"><span className={labelCap}>Categoría</span><select name="category" defaultValue="UTILITY" className={ctrl}><option value="UTILITY">UTILITY</option><option value="MARKETING">MARKETING</option></select></label>
      <label className="grid gap-0.5"><span className={labelCap}>Idioma</span><select name="language" defaultValue="es" className={ctrl}><option value="es">es</option><option value="es_CO">es_CO</option><option value="en_US">en_US</option></select></label>
    </>
  );
}
