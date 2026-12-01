export function CloseSheetCopySectionTextarea({
  fieldId,
  text,
  showAll,
}: {
  fieldId: string;
  text: string;
  showAll: boolean;
}) {
  if (showAll) {
    return (
      <textarea
        id={fieldId}
        readOnly
        rows={8}
        value={text}
        className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
      />
    );
  }
  return <textarea id={fieldId} readOnly hidden value={text} aria-hidden="true" tabIndex={-1} />;
}