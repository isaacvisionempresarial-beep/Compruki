"use client";

export function PendingApprovalsDraftFormFieldsText({
  title,
  setTitle,
  body,
  setBody,
  canApproveCatalog,
  inputClass,
  areaClass,
}: {
  title: string;
  setTitle: (value: string) => void;
  body: string;
  setBody: (value: string) => void;
  canApproveCatalog: boolean;
  inputClass: string;
  areaClass: string;
}) {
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
    </>
  );
}