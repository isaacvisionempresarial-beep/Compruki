export type OpenAIProbeResult = {
  ok: boolean;
  /** true si hay clave en env (sin revelarla). */
  keyConfigured: boolean;
  detail: string;
  model: string;
  checkedAt: string;
};

export type OpenAIChatResult =
  | {
      ok: true;
      text: string;
      model: string;
      promptTokens: number;
      completionTokens: number;
      /** Estimación local en COP para agent_runs; no es factura de OpenAI. */
      costEstimateCop: number;
    }
  | { ok: false; detail: string };