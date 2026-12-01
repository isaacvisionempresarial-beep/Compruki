"use client";

export function PendingApprovalsDraftFormFieldsCta({
  cta,
  setCta,
  canApproveCatalog,
  inputClass,
}: {
  cta: string;
  setCta: (value: string) => void;
  canApproveCatalog: boolean;
  inputClass: string;
}) {
  return (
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
  );
}