import { revalidatePath } from "next/cache"; import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";
export const finishFaq = (result: { error?: string | null }, ok: string): BotPanelState =>
  result.error ? { error: result.error, ok: null } : (revalidatePath("/panel/whatsapp"), { error: null, ok });
