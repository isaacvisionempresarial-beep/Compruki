"use client";

import { generateSaasGuideAction } from "@/server/agent-panel-actions";

export function SaasGuidePanelForm({
  preserveQuery,
  preserveCategory,
  preserveContentSku,
  preserveCampaignSku,
  enabled,
}: {
  preserveQuery: string;
  preserveCategory: string;
  preserveContentSku: string;
  preserveCampaignSku: string;
  enabled: boolean;
}) {
  return (
    <form action={generateSaasGuideAction} className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</p>
      {preserveQuery ? <input type="hidden" name="q" value={preserveQuery} /> : null}
      {preserveCategory ? <input type="hidden" name="categoria" value={preserveCategory} /> : null}
      {preserveContentSku ? <input type="hidden" name="sku" value={preserveContentSku} /> : null}
      {preserveCampaignSku ? <input type="hidden" name="campanaSku" value={preserveCampaignSku} /> : null}
      <nav aria-label="Consulta" className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="submit"
          title="Generarla no cambia pedidos."
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Generar guía
        </button>
      </nav>
    </form>
  );
}