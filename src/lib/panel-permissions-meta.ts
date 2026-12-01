import type { PanelPermission } from "@/lib/panel-permissions-keys";

export const PANEL_PERMISSION_META: Array<{
  key: PanelPermission;
  label: string;
  hint: string;
}> = [
  { key: "orders_money", label: "Dinero en pedidos", hint: "Flete, costo y marca de cobro." },
  { key: "catalog_manage", label: "Catálogo crítico", hint: "Precios, alta, baja y publicación." },
  { key: "agents_manage", label: "Agentes", hint: "Aprobar borradores, presupuestos y OpenAI." },
  { key: "store_settings", label: "Ajustes de tienda", hint: "Identidad y configuración sensible." },
  { key: "users_manage", label: "Usuarios y roles", hint: "Invitar, quitar y parametrizar roles." },
  { key: "backups", label: "Respaldos", hint: "Descargar pedidos y fichas." },
  { key: "whatsapp_manage", label: "WhatsApp", hint: "Verificar Meta y enviar desde el panel." },
];
