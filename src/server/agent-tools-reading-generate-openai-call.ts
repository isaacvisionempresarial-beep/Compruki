import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools-margin";
import { buildAnalystOpenAIPayload } from "@/server/agent-tools-reading-generate-openai-payload";
import { parseOpenAIAnalystReading } from "@/server/agent-tools-reading-parse";
import type { AnalystReading } from "@/server/agent-tools-reading-types";

export type AnalystOpenAIInput = { focus: string; margins: MarginBreakdown[]; scenarios: ProductScenarios[]; orders: OrderFinancials };

export async function analystOpenAIReading({ focus, margins, scenarios, orders }: AnalystOpenAIInput): Promise<AnalystReading | null> {
  const { openAIKeyConfigured, chatJsonCompletion } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return null;
  try {
    const payload = buildAnalystOpenAIPayload({ focus, margins, scenarios, orders }); const completion = await chatJsonCompletion({ system: payload.system, user: payload.user, maxTokens: 400 });
    const bullets = completion.ok ? parseOpenAIAnalystReading(completion.text) : null;
    return completion.ok && bullets ? { focusSku: focus, bullets, via: "openai", costEstimateCop: completion.costEstimateCop } : null;
  } catch { return null; }
}
