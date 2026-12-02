import { WhatsAppPageBody } from "@/app/panel/whatsapp/page-body";
export const metadata = { title: "WhatsApp", description: "Conexión Meta Cloud API, webhook y envío de prueba para operadores del panel." };
export const dynamic = "force-dynamic";
export default async function WhatsAppPage() {
  return <WhatsAppPageBody />;
}
