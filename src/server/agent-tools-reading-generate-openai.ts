import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools-margin";
import { rememberAnalystReading } from "@/server/agent-tools-reading-cache";
import { buildAnalystOpenAIPayload } from "@/server/agent-tools-reading-generate-openai-payload";
import { parseOpenAIAnalystReading } from "@/server/agent-tools-reading-parse";
import type { AnalystReading } from "@/server/agent-tools-reading-types";

export async function generateAnalystReadingWithOpenAI(input: {
  focus: string;
  margins: MarginBreakdown[];
  scenarios: ProductScenarios[];
  orders: OrderFinancials;
  cifras: AnalystReading;
}): Promise<AnalystReading> {
  const { focus, margins, scenarios, orders, cifras } = input;
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberAnalystReading(cifras);
    return cifras;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const payload = buildAnalystOpenAIPayload({ focus, margins, scenarios, orders });
    const completion = await chatJsonCompletion({
      system: payload.system,
      user: payload.user,
      maxTokens: 400,
    });

    if (!completion.ok) {
      rememberAnalystReading(cifras);
      return cifras;
    }

    const bullets = parseOpenAIAnalystReading(completion.text);
    if (!bullets) {
      rememberAnalystReading(cifras);
      return cifras;
    }

    const reading: AnalystReading = {
      focusSku: focus,
      bullets,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberAnalystReading(reading);
    return reading;
  } catch {
    rememberAnalystReading(cifras);
    return cifras;
  }
}
