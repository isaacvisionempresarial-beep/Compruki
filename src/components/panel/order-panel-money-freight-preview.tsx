export function FreightFormPreview({
  returnPreview,
  realizedPreview,
  error,
}: {
  returnPreview: string | null;
  realizedPreview: string | null;
  error: string | null | undefined;
}) {
  return (
    <>
      {returnPreview || realizedPreview ? (
        <p className="text-sm leading-5 text-ink">{returnPreview ?? realizedPreview}</p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
    </>
  );
}
