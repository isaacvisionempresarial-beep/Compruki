"use client";

import { ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesCreateMetaFields() {
  return (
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
  );
}

export function WhatsAppTemplatesCreateExamples({ draftPositions }: { draftPositions: number[] }) {
  if (draftPositions.length === 0) return null;
  return (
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
  );
}
