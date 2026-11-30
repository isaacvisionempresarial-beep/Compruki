import Link from "next/link";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export function ConnectionsPlatformPanel({
  healthOk,
  tenantPilotOk,
  openaiConnected,
  openaiKeyConfigured,
  canProbeOpenAI,
  openaiProbe,
  openaiAction,
  openaiPending,
}: {
  healthOk: boolean;
  tenantPilotOk: boolean;
  openaiConnected: boolean;
  openaiKeyConfigured: boolean;
  canProbeOpenAI: boolean;
  openaiProbe: ProbeOpenAIState;
  openaiAction: (payload: FormData) => void;
  openaiPending: boolean;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="plataforma">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Local</p>
      <h2 id="plataforma" className="mt-0.5 text-sm font-semibold">
        Plataforma COMPRUKI
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Estado local del piloto. El checkout no depende de Dropi ni de OpenAI.
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Listo</p>
          <p className="mt-0.5 font-semibold">{healthOk ? "OK · /api/health" : "Incompleto"}</p>
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda piloto</p>
          <p className="mt-0.5 font-semibold">{tenantPilotOk ? "tienda-piloto" : "No responde"}</p>
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">OpenAI</p>
          <p className={`mt-0.5 font-semibold ${openaiConnected || openaiProbe.result?.ok ? "text-ink" : "text-warning"}`}>
            {openaiProbe.result?.ok || openaiConnected
              ? "Conectado"
              : openaiKeyConfigured || openaiProbe.result?.keyConfigured
                ? "Clave presente · prueba falló"
                : "No conectado"}
          </p>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            {openaiProbe.result?.detail ??
              (openaiConnected
                ? "La última prueba de health respondió OK. Agentes P0 siguen locales hasta AG-1."
                : openaiKeyConfigured
                  ? "Hay OPENAI_API_KEY. Prueba la conexión; el checkout no depende de OpenAI."
                  : "Falta OPENAI_API_KEY en el servidor. El checkout no depende de OpenAI.")}
          </p>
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
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes prioritarios</p>
          <p className="mt-0.5 font-semibold">Modo determinista</p>
          <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link href="/panel/agentes" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
              Abrir centro de agentes
            </Link>
          </nav>
        </li>
      </ul>
    </section>
  );
}