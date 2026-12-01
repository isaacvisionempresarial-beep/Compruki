import type { Metadata } from "next";
import { SettingsPageBody } from "@/app/panel/ajustes/page-body";

export const metadata: Metadata = { title: "Configuración", description: "Cuenta, tienda piloto y estado del entorno. Dropi en pausa." };

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  return <SettingsPageBody />;
}
