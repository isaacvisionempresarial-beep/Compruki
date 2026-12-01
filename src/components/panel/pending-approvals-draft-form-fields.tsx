"use client";

import { PendingApprovalsDraftFormFieldsCta } from "@/components/panel/pending-approvals-draft-form-fields-cta";
import type { PendingApprovalsDraftFormFieldsProps } from "@/components/panel/pending-approvals-draft-form-fields-props";

export function PendingApprovalsDraftFormFields({
  title,
  setTitle,
  body,
  setBody,
  cta,
  setCta,
  canApproveCatalog,
}: PendingApprovalsDraftFormFieldsProps) {
  const inputClass = `h-10 w-full rounded-[10px] border border-line px-3 text-sm focus:border-accent focus:outline-none ${canApproveCatalog ? "bg-card" : "bg-subtle"}`;
  const areaClass = `w-full rounded-[10px] border border-line px-3 py-2 text-sm focus:border-accent focus:outline-none ${canApproveCatalog ? "bg-card" : "bg-subtle"}`;

  return (
    <>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Título a escribir</span>
        <input
          name="title"
          title="Escribirlo no publica ni cobra. El precio y la publicación no cambian."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={200}
          readOnly={!canApproveCatalog}
          className={inputClass}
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
          className={areaClass}
        />
      </label>
      <PendingApprovalsDraftFormFieldsCta
        cta={cta}
        setCta={setCta}
        canApproveCatalog={canApproveCatalog}
        inputClass={inputClass}
      />
    </>
  );
}