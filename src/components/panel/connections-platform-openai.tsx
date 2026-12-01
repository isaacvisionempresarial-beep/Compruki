import { ConnectionsPlatformOpenAIProbe } from "@/components/panel/connections-platform-openai-probe";
import type { ConnectionsPlatformOpenAIProps } from "@/components/panel/connections-platform-openai-props";

export function ConnectionsPlatformOpenAI({
  openaiConnected,
  openaiKeyConfigured,
  canProbeOpenAI,
  openaiProbe,
  openaiAction,
  openaiPending,
}: ConnectionsPlatformOpenAIProps) {
  return (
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
      <ConnectionsPlatformOpenAIProbe
        canProbeOpenAI={canProbeOpenAI}
        openaiAction={openaiAction}
        openaiPending={openaiPending}
        openaiProbe={openaiProbe}
      />
    </li>
  );
}