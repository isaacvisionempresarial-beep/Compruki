"use client";

import { useActionState, useState } from "react";
import type { PendingApproval } from "@/server/agent-central";
import { resolvePendingApprovalAction, type ResolveApprovalState } from "@/server/approval-actions";
import { PendingApprovalsDraftComparison } from "@/components/panel/pending-approvals-draft-form-comparison";
import { liveDiffs } from "@/components/panel/pending-approvals-draft-form-helpers";

const initial: ResolveApprovalState = { error: null, message: null };

export function PendingApprovalsDraftForm({
  id,
  preview,
  approveDisabled,
  canApproveCatalog,
}: {
  id: string;
  preview: NonNullable<PendingApproval["preview"]>;
  approveDisabled: boolean;
  canApproveCatalog: boolean;
}) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, initial);
  const [title, setTitle] = useState(preview.title === "(sin título)" ? "" : preview.title);
  const [body, setBody] = useState(preview.body === "(sin cuerpo)" ? "" : preview.body);
  const [cta, setCta] = useState(preview.cta);
  const diffs = liveDiffs(preview, title, body, cta);

  return (
    <form action={action} className="mt-2 grid gap-2">
      <PendingApprovalsDraftComparison preview={preview} canApproveCatalog={canApproveCatalog} diffs={diffs} />
      <input type="hidden" name="kind" value="borrador" />
      <input type="hidden" name="id" value={id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Edición</p>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Título a escribir</span>
        <input
          name="title"
          title="Escribirlo no publica ni cobra. El precio y la publicación no cambian."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={200}
          readOnly={!canApproveCatalog}
          className={`h-10 w-full rounded-[10px] border border-line px-3 text-sm focus:border-accent focus:outline-none ${canApproveCatalog ? "bg-card" : "bg-subtle"}`}
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Cuerpo a escribir</span>
        <textarea
          name="body"
          title="Escribirlo no publica ni cobra. El precio y la publicación no cambian."
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={4000}
          rows={5}
          readOnly={!canApproveCatalog}
          className={`w-full rounded-[10px] border border-line px-3 py-2 text-sm focus:border-accent focus:outline-none ${canApproveCatalog ? "bg-card" : "bg-subtle"}`}
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Invitación</span>
        <input
          name="cta"
          title="Escribirlo no publica ni cobra. El precio y la publicación no cambian."
          value={cta}
          onChange={(event) => setCta(event.target.value)}
          maxLength={120}
          readOnly={!canApproveCatalog}
          className={`h-10 w-full rounded-[10px] border border-line px-3 text-sm focus:border-accent focus:outline-none ${canApproveCatalog ? "bg-card" : "bg-subtle"}`}
        />
      </label>
      {approveDisabled ? (
        <p role="status" className="text-sm font-medium text-coral">
          No se puede aprobar: el SKU no está en el catálogo local. Puedes rechazar el borrador.
        </p>
      ) : null}
      {!canApproveCatalog ? (
        <p role="status" className="text-sm font-medium text-coral">
          Solo el propietario puede aprobar y escribir en el catálogo. Puedes rechazar el borrador.
        </p>
      ) : null}
      <p className="text-xs leading-5 text-muted">
        {canApproveCatalog
          ? "Escribe el texto de la ficha. El precio y la publicación no cambian."
          : "Si el propietario lo aprueba, escribe ese texto. El precio y la publicación no cambian."}
      </p>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          name="decision"
          value="approve"
          title="Aprobarlo escribe el texto. El precio y la publicación no cambian."
          disabled={pending || approveDisabled || !canApproveCatalog}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          {pending ? "…" : "Aprobar texto"}
        </button>
        <button
          type="submit"
          name="decision"
          value="reject"
          title="Rechazarlo no escribe en el catálogo ni cobra."
          disabled={pending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
        >
          {pending ? "…" : "Rechazar"}
        </button>
      </nav>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}