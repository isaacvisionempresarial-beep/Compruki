"use client";

import { useActionState } from "react";
import type { ContentCreatorDraftCardProps } from "@/components/panel/content-creator-draft-card-props";
import { saveContentDraftAction, type SaveDraftState } from "@/server/content-actions";

const initial: SaveDraftState = { error: null, message: null };

export function ContentCreatorDraftCardFields({ sku, draft, enabled }: ContentCreatorDraftCardProps) {
  const [state, action, pending] = useActionState(saveContentDraftAction, initial);

  return (
    <>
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
    </>
  );
}