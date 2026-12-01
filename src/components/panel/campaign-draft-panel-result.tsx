"use client";

import { useState } from "react";
import type { CampaignDraft } from "@/server/agent-campaign-draft";
import { CampaignDraftPanelResultBody } from "@/components/panel/campaign-draft-panel-result-body";
import { campaignDraftPackText } from "@/components/panel/campaign-draft-panel-result-copy";

export function CampaignDraftPanelResult({ draft }: { draft: CampaignDraft }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  async function copyPack() {
    try {
      await navigator.clipboard.writeText(campaignDraftPackText(draft));
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="elevate-1 mt-3 space-y-2 rounded-[14px] border border-line bg-card px-4 py-3">
      <CampaignDraftPanelResultBody draft={draft} />
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no publica ni compra anuncios."
          onClick={copyPack}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Copiado" : "Copiar borrador"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se publica ni se gasta.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </div>
  );
}
