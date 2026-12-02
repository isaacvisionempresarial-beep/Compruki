import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";
import { hotkeyTargetIsField } from "@/components/panel/inbox-hotkey-dispatch-types";
import { dispatchInboxCrmHotkey } from "@/components/panel/inbox-hotkey-dispatch-crm";
import { dispatchInboxBracketHotkey, dispatchInboxEscapeHotkey } from "@/components/panel/inbox-hotkey-dispatch-nav";

export type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Maneja un keydown del Inbox (CRM, cola y búsqueda). */
export function dispatchInboxHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
  if (dispatchInboxEscapeHotkey(event, ctx)) return;
  if (hotkeyTargetIsField(event.target as HTMLElement | null)) return;
  if (dispatchInboxCrmHotkey(event, ctx, event.key.toLowerCase())) return;
  dispatchInboxBracketHotkey(event, ctx);
}
