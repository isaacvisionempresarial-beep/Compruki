import type { FailureScope } from "@/lib/failure-copy-types";
import { APP_FAILURE_COPY, type FailureCopy } from "@/lib/failure-copy-data-app";


export const FAILURE_COPY: Record<FailureScope, FailureCopy> = {
  tienda: {
    eyebrow: "Tienda",
    title: "No se pudo abrir esta pantalla",
    body: "La tienda no cargó esta vez. El carrito de este navegador no cambia. No se registró un pedido y nadie cobra.",
    retryTitle: "Reintentar no registra pedido ni cobra.",
    links: [
      { href: "/tienda", label: "Ver productos", title: "Verlos no cambia los precios publicados ni crea un pedido." },
      { href: "/tienda/carrito", label: "Ver carrito", title: "Abrirlo no cobra ni registra un pedido." },
    ],
  },
  panel: {
    eyebrow: "Panel",
    title: "No se pudo abrir esta pantalla",
    body: "El panel no cargó esta vez. No se leyeron ni se cambiaron los pedidos. Nadie cobra. Dropi no está conectado.",
    retryTitle: "Reintentar no cambia pedidos ni cobra.",
    links: [
      { href: "/panel", label: "Volver al panel", title: "Abrirlo no cobra ni cambia pedidos." },
      { href: "/panel/pedidos", label: "Ver pedidos", title: "" },
    ],
  },
  app: APP_FAILURE_COPY,
};
