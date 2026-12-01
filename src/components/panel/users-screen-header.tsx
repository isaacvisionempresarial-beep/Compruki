export function UsersScreenHeader({
  feedbackError,
  feedbackOk,
}: {
  feedbackError: string | null | undefined;
  feedbackOk: string | null | undefined;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Usuarios y roles</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Invita al equipo, asigna roles y parametriza qué puede hacer cada uno en el panel.
      </p>
      {feedbackError ? <p className="mt-4 text-sm text-danger">{feedbackError}</p> : null}
      {feedbackOk ? <p className="mt-4 text-sm text-success">{feedbackOk}</p> : null}
    </>
  );
}
