import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { InboxScreen } from "@/components/panel/inbox-screen";
import { loadInboxPageData, type InboxPageSearchParams } from "@/app/panel/inbox/inbox-page-load";
import { buildInboxScreenProps } from "@/app/panel/inbox/page-props";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export const metadata: Metadata = { title: "Inbox WhatsApp", description: "Bandeja de conversaciones Meta Cloud API con pipeline CRM." };

export const dynamic = "force-dynamic";

export default async function InboxPage({ searchParams }: { searchParams: Promise<InboxPageSearchParams> }) {
  const access = await requirePanelAccess();
  if (!hasPermission(access, "whatsapp_manage")) redirect("/panel/whatsapp");
  const loaded = await loadInboxPageData(await searchParams);

  return <InboxScreen {...buildInboxScreenProps(loaded, access.roleLabel)} />;
}
