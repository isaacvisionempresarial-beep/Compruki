import type { CampaignDraft } from "@/server/agent-campaign-draft";

export function CampaignDraftPanelResultBody({ draft }: { draft: CampaignDraft }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
        {" · "}
        {draft.sku}
      </p>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Hipótesis</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.hypothesis}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Titular</p>
        <p className="mt-1 text-sm font-semibold text-ink">{draft.headline}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.primaryText}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Audiencia (pista)</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.audienceHint}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Presupuesto (nota)</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.budgetNote}</p>
      </div>
      <p className="text-sm text-muted">
        CTA: <span className="font-semibold text-ink">{draft.cta}</span>
      </p>
    </>
  );
}
