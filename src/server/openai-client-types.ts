export type OpenAIProbeResult = { ok: boolean; keyConfigured: boolean; detail: string; model: string; checkedAt: string; };
export type OpenAIChatResult = { ok: true; text: string; model: string; promptTokens: number; completionTokens: number; costEstimateCop: number; } | { ok: false; detail: string; };
