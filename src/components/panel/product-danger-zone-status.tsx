"use client";

export function ProductDangerZoneStatus({
  deleteError,
  deactivateError,
  deactivateMessage,
}: {
  deleteError?: string | null;
  deactivateError?: string | null;
  deactivateMessage?: string | null;
}) {
  return (
    <>
      {deleteError || deactivateError ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {deleteError ?? deactivateError}
        </p>
      ) : null}
      {deactivateMessage ? (
        <p role="status" className="mt-2 text-sm font-semibold text-accent-strong">
          {deactivateMessage}
        </p>
      ) : null}
    </>
  );
}