import type { Metadata } from "next";
import { ConnectionsScreen } from "@/components/panel/connections-screen";
import { readDropiQueue } from "@/server/dropi-connection";
import { getHealthSnapshot } from "@/server/health";
import { requirePanelAccess } from "@/server/panel-auth";
import { buildConnectionsScreenProps } from "@/app/panel/conexiones/page-props";

export const metadata: Metadata = {
  title: "Conexiones",
  description: "Conexiones del piloto. Dropi en pausa; readiness y OpenAI. WhatsApp se gestiona en su pantalla.",
};

export const dynamic = "force-dynamic";

export default async function ConnectionsPage() {
  const [access, health, queue] = await Promise.all([requirePanelAccess(), getHealthSnapshot(), readDropiQueue()]);
  return <ConnectionsScreen {...buildConnectionsScreenProps(access, health, queue)} />;
}
