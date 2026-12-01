"use client";

import type { ContentCreatorDraftCardProps } from "@/components/panel/content-creator-draft-card-props";
import { ContentCreatorDraftCardFields } from "@/components/panel/content-creator-draft-card-fields";

export function ContentCreatorDraftCard({ sku, draft, enabled }: ContentCreatorDraftCardProps) {
  return (
    <article className="elevate-1 flex h-full flex-col rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        {draft.channel} · {draft.source}
      </p>
      <h4 className="mt-1 text-sm font-semibold">{draft.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-5 text-muted whitespace-pre-wrap">{draft.body}</p>
      <p className="mt-2 text-sm font-semibold">Invitación: {draft.cta}</p>
      <ContentCreatorDraftCardFields sku={sku} draft={draft} enabled={enabled} />
    </article>
  );
}