export function AttentionSheetFullCopyPreview({
  showAll,
  fullText,
  failed,
}: {
  showAll: boolean;
  fullText: string;
  failed: boolean;
}) {
  return (
    <>
      {showAll ? (
        <textarea
          readOnly
          rows={8}
          value={fullText}
          title="Leerlo no envía el mensaje ni cambia el total guardado."
          className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
        />
      ) : null}
      {failed ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </>
  );
}