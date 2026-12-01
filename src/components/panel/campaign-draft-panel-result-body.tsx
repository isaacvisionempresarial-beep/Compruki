import type { ReactNode } from "react";
import type { CampaignDraft } from "@/server/agent-campaign-draft";

const label = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";

function Field({ title, cls, children }: { title: string; cls: string; children: ReactNode }) {
  return (
    <div>
      <p className={label}>{title}</p>
      <p className={`mt-1 ${cls}`}>{children}</p>
    </div>
  );
}

export function CampaignDraftPanelResultBody({ draft }: { draft: CampaignDraft }) {
  return (
    <>
      <p className={label}>Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}{draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}{" · "}{draft.sku}</p>
      <Field title="Hipótesis" cls="text-sm leading-5 text-muted">{draft.hypothesis}</Field>
      <Field title="Titular" cls="text-sm font-semibold text-ink">{draft.headline}</Field>
      <Field title="Texto" cls="text-sm leading-5 text-ink whitespace-pre-wrap">{draft.primaryText}</Field>
      <Field title="Audiencia (pista)" cls="text-sm leading-5 text-muted">{draft.audienceHint}</Field>
      <Field title="Presupuesto (nota)" cls="text-sm leading-5 text-muted">{draft.budgetNote}</Field>
      <p className="text-sm text-muted">CTA: <span className="font-semibold text-ink">{draft.cta}</span></p>
    </>
  );
}
