"use client";

export function ProductEditorMediaNotes({
  imageNote,
  imageError,
}: {
  imageNote: string | null;
  imageError: string | null;
}) {
  return (
    <>
      {imageNote ? <p className="mt-1.5 text-[11px] text-ink">{imageNote}</p> : null}
      {imageError ? (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
          {imageError}
        </p>
      ) : null}
    </>
  );
}
