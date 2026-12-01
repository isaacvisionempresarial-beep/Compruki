"use client";
import { StatusPage } from "@/components/status-page";
import { OFFLINE_ACTIONS, OFFLINE_ASIDE_ITEMS } from "@/components/offline-screen-content";
export function OfflineScreen() {
  return (
    <main id="contenido" tabIndex={-1} className="min-h-dvh bg-canvas outline-none">
      <StatusPage
        showBrand eyebrow="Sin red" title="No hay conexión"
        body="Sin internet no cargan pantallas nuevas. No cobra. El carrito de este navegador puede seguir aquí; no se confirma ni se envía un pedido."
        actions={OFFLINE_ACTIONS} asideTitle="Qué significa" asideItems={OFFLINE_ASIDE_ITEMS}
      />
    </main>
  );
}
