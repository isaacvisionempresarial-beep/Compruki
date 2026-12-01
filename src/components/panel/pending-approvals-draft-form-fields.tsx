"use client";

export function PendingApprovalsDraftFormFields({
  title,
  setTitle,
  body,
  setBody,
  cta,
  setCta,
  canApproveCatalog,
}: {
  title: string;
  setTitle: (value: string) => void;
  body: string;
  setBody: (value: string) => void;
  cta: string;
  setCta: (value: string) => void;
  canApproveCatalog: boolean;
}) {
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
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Invitación</span>
        <input
          name="cta"
          title="Escribirlo no publica ni cobra. El precio y la publicación no cambian."
          value={cta}
          onChange={(event) => setCta(event.target.value)}
          maxLength={120}
          readOnly={!canApproveCatalog}
          className={inputClass}
        />
      </label>
    </>
  );
}