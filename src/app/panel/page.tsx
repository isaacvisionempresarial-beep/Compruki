import { Dashboard } from "@/components/panel/dashboard";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { loadPanelPageData } from "@/app/panel/page-load";
import { panelPageMetadata } from "@/app/panel/page-metadata";
export const metadata = panelPageMetadata;
export const dynamic = "force-dynamic";
export default async function PanelPage() {
  const access = await requirePanelAccess();
  const data = await loadPanelPageData(access);
  return (
    <Dashboard {...data} canManageOrderMoney={hasPermission(access, "orders_money")} canApproveCatalog={hasPermission(access, "catalog_manage")}
      canOpenInbox={hasPermission(access, "whatsapp_manage")} />
  );
}
