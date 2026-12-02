import type { SupportResolutionDraft } from "@/server/agent-support-draft";

export function OrderSupportDraftBodySectionsNote({ draft }: { draft: SupportResolutionDraft }) {
  return (
    <div>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso al cliente</p>
      <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.customerNote}</p>
    </div>
  );
}
