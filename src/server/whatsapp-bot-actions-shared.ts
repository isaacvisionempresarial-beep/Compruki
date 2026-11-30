import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export type BotPanelState = {
  error: string | null;
  ok: string | null;
};

export const emptyBotPanelState: BotPanelState = { error: null, ok: null };

export async function requireWaManage() {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "whatsapp_manage")) return null;
  return access;
}