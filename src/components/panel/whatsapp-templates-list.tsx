"use client";

import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import { WhatsAppTemplatesListRow } from "@/components/panel/whatsapp-templates-list-row";

export function WhatsAppTemplatesList({ templates }: { templates: WhatsAppTemplateRow[] }) {
  if (templates.length === 0) {
    return <p className="mt-2 text-[11px] text-muted">Sin plantillas (o falta WABA ID).</p>;
  }

  return (
    <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto">
      {templates.map((item) => (
        <WhatsAppTemplatesListRow
          key={`${item.name}-${item.language}-${item.status}`}
          item={item}
        />
      ))}
    </ul>
  );
}