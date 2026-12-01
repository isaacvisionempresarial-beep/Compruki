/** Tipos y helpers del Inbox (sin UI). */
export {
  bundleFromAction,
  contextAfterSwitch,
  inboxEmptyState,
  type InboxBundle,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared-state";
export { isCrmNavFilter, isPressureFilter, sortConversationsByCrm } from "@/lib/inbox-shared-filters";
export { inboxBtn, inboxBtnDark, inboxBtnIconDark, inboxCtrl, outboundAuthor } from "@/lib/inbox-shared-ui";