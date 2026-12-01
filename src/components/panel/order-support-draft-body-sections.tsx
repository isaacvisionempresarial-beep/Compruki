import type { SupportResolutionDraft } from "@/server/agent-support-draft";

export function OrderSupportDraftBodySections({ draft }: { draft: SupportResolutionDraft }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}{draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
      </p>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pasos internos</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">{draft.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso al cliente</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.customerNote}</p>
      </div>
    </>
  );
}
