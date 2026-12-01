import type { FailureLink } from "@/lib/failure-copy-types";

export type FailureCopy = { eyebrow: string; title: string; body: string; retryTitle: string; links: FailureLink[] };

export const APP_FAILURE_COPY: FailureCopy = {
  eyebrow: "COMPRUKI",
  title: "No se pudo abrir",
  body: "Esta pantalla no cargó. No se creó ni se cambió un pedido. Nadie cobra.",
  retryTitle: "Reintentar no crea un pedido ni cobra.",
  links: [
    { href: "/tienda", label: "Ir a la tienda", title: "Abrirla no registra pedido ni cobra." },
    { href: "/ingresar", label: "Entrar al panel", title: "Abrirlo no cobra ni cambia pedidos." },
  ],
};
