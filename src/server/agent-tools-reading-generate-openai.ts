import { rememberAnalystReading } from "@/server/agent-tools-reading-cache";
import { analystOpenAIReading, type AnalystOpenAIInput } from "@/server/agent-tools-reading-generate-openai-call";
import type { AnalystReading } from "@/server/agent-tools-reading-types";
export async function generateAnalystReadingWithOpenAI(input: AnalystOpenAIInput & { cifras: AnalystReading }): Promise<AnalystReading> {
  const reading = (await analystOpenAIReading(input)) ?? input.cifras;
  rememberAnalystReading(reading);
  return reading;
}
