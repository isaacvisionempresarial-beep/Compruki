import type { ProbeOpenAIState } from "@/server/openai-actions";

export function ConnectionsPlatformOpenAIProbe({
  canProbeOpenAI,
  openaiAction,
  openaiPending,
  openaiProbe,
}: {
  canProbeOpenAI: boolean;
  openaiAction: (payload: FormData) => void;
  openaiPending: boolean;
  openaiProbe: ProbeOpenAIState;
}) {
  return (
    <>
      {canProbeOpenAI ? (
        <form action={openaiAction} className="mt-2">
          <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
            <button
              type="submit"
              disabled={openaiPending}
              title="No envía datos de la tienda."
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-60"
            >
              {openaiPending ? "Probando…" : "Probar OpenAI"}
            </button>
          </nav>
        </form>
      ) : null}
      {openaiProbe.error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {openaiProbe.error}
        </p>
      ) : null}
      {openaiProbe.result?.ok ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          {openaiProbe.result.detail}
        </p>
      ) : null}
    </>
  );
}