import type { Metadata } from "next";
import type { ClientesSearchParams } from "@/components/panel/clientes-page-params";
import { CustomersScreen } from "@/components/panel/customers-screen";
import { requirePanelAccess } from "@/server/panel-auth";
import { loadClientesPageData } from "@/app/panel/clientes/clientes-page-load";
import { buildClientesScreenProps } from "@/app/panel/clientes/page-screen-props";

export const metadata: Metadata = { title: "Clientes", description: "CRM con pipeline Lead → Postventa, cuentas de tienda e Inbox WhatsApp." };

export const dynamic = "force-dynamic";

export default async function ClientesPage({ searchParams }: { searchParams: Promise<ClientesSearchParams> }) {
  const params = await searchParams;
  const access = await requirePanelAccess();
  const data = await loadClientesPageData(access);
  return <CustomersScreen {...buildClientesScreenProps(params, access, data)} />;
}
