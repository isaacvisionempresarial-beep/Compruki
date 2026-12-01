import type { ProbeOpenAIState } from "@/server/openai-actions";

export type ConnectionsPlatformOpenAIProps = {
  openaiConnected: boolean;
  openaiKeyConfigured: boolean;
  canProbeOpenAI: boolean;
  openaiProbe: ProbeOpenAIState;
  openaiAction: (payload: FormData) => void;
  openaiPending: boolean;
};