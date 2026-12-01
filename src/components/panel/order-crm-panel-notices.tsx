export function OrderCrmPanelNotices({ flash, error }: { flash: boolean; error: string | null }) {
  return (
    <>
      {flash ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          Seguimiento guardado. No se envió mensaje.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </>
  );
}
