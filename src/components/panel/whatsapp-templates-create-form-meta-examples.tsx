"use client";

import { ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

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