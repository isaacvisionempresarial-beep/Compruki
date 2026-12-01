"use client";

export function AccountProfileSectionFeedback({
  pending,
  error,
  message,
}: {
  pending: boolean;
  error: string | null;
  message: string | null;
}) {
  return (
    <>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      {message ? (
        <p role="status" className="text-sm text-accent-strong">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Guardar
      </button>
    </>
  );
}
