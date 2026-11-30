export type { CrmContact, PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts-types";

export { normalizeCrmPhone, phonesMatchLast10, recentOrdersForPhone } from "@/lib/crm-contacts-phone";

export {
  compareOpenFollowupsByUrgency,
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  openFollowupChipForPhone,
  openFollowupChipsForPhone,
} from "@/lib/crm-contacts-chips";

export {
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
} from "@/lib/crm-contacts-inherit";

export { buildCrmContacts } from "@/lib/crm-contacts-queries";