"use client";

import { useActionState } from "react";
import type { ContentDraft } from "@/server/agent-content";
import { saveContentDraftAction, type SaveDraftState } from "@/server/content-actions";

const initial: SaveDraftState = { error: null, message: null };

export function ContentCreatorDraftCard({
  sku,
  draft,
  enabled,
}: {
  sku: string;
  draft: ContentDraft;
  enabled: boolean;
}) {
  const [state, action, pending] = useActionState(saveContentDraftAction, initial);

  return (
    <article className="elevate-1 flex h-full flex-col rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        {draft.channel} · {draft.source}
      </p>
      <h4 className="mt-1 text-sm font-semibold">{draft.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-5 text-muted whitespace-pre-wrap">{draft.body}</p>
      <p className="mt-2 text-sm font-semibold">Invitación: {draft.cta}</p>

      <form action={action} className="mt-3 contents">
        <input type="hidden" name="sku" value={sku} />
        <input type="hidden" name="channel" value={draft.channel} />
        <input type="hidden" name="title" value={draft.title} />
        <input type="hidden" name="body" value={draft.body} />
        <input type="hidden" name="cta" value={draft.cta} />
        <input type="hidden" name="source" value={draft.source} />
        <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
          <button
            type="submit"
            title="Guardarlo no publica ni cobra."
            disabled={pending || !enabled}
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
          >
            {pending ? "Guardando…" : "Guardar borrador"}
          </button>
        </nav>
      </form>
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </article>
  );
}