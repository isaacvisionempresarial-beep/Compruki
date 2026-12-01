import type { loadInboxPageData } from "@/app/panel/inbox/inbox-page-load";

type PageLoad = Awaited<ReturnType<typeof loadInboxPageData>>;

export function buildInboxScreenProps({ data, initialFilter }: PageLoad, accessRoleLabel: string) {
  return {
    tableReady: data.tableReady, initialConversations: data.conversations, initialActiveId: data.activeId,
    initialMessages: data.messages, initialActiveOrders: data.activeOrders, initialActiveOrderExtra: data.activeOrderExtra,
    initialActiveFollowup: data.activeFollowup, initialActiveFollowups: data.activeFollowups,
    initialCrmById: data.crmById, assignees: data.assignees, templates: data.templates, actorUserId: data.actorUserId,
    roleLabel: data.roleLabel || accessRoleLabel, bootError: data.bootError, businessPhoneLabel: data.businessPhoneLabel,
    initialFilter, filterBadges: data.filterBadges, quickReplies: data.quickReplies,
  };
}
