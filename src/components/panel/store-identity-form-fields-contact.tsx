"use client";

import type { StoreIdentityFormFieldsProps } from "@/components/panel/store-identity-form-fields-props";

export function StoreIdentityFormFieldsContact({ identity }: Pick<StoreIdentityFormFieldsProps, "identity">) {
  return (
    <>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Frase pública</span>
        <textarea name="tagline" rows={3} maxLength={220} defaultValue={identity.tagline} placeholder="Ej. Ropa y accesorios. Pagas al recibir. El envío se acuerda aparte." className="w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none" />
        <span className="mt-1 block text-xs text-muted">Vacío: se usa el texto por defecto de COMPRUKI.</span>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">WhatsApp de contacto</span>
        <input name="whatsapp" inputMode="tel" maxLength={14} defaultValue={identity.whatsapp} placeholder="3001234567" className="h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:outline-none" />
        <span className="mt-1 block text-xs text-muted">10 dígitos que empiecen en 3. Vacío: sin botón. Abrirlo es a mano; Compruki no envía.</span>
      </label>
    </>
  );
}
