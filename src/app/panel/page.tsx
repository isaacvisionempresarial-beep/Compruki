import type { Metadata } from "next";
import { Dashboard } from "@/components/panel/dashboard";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { loadPanelPageData } from "@/app/panel/page-load";

export const metadata: Metadata = {
  title: "Panel",
  description: "Resumen de la tienda piloto: pedidos, colas de trabajo y muestra. Dropi no está conectado.",
};

export const dynamic = "force-dynamic";

export default async function PanelPage() {
  const access = await requirePanelAccess();
  const data = await loadPanelPageData(access);

  return (
    <Dashboard
      {...data}
      canManageOrderMoney={hasPermission(access, "orders_money")}
      canApproveCatalog={hasPermission(access, "catalog_manage")}
      canOpenInbox={hasPermission(access, "whatsapp_manage")}
    />
  );
}
