export const OFFLINE_ACTIONS = [
  { label: "Intentar de nuevo", title: "Reintentar no cobra ni registra un pedido.", primary: true, onClick: () => window.location.reload() },
  { href: "/tienda", label: "Ir a la tienda", title: "Abrirla no registra pedido ni cobra." },
];
export const OFFLINE_ASIDE_ITEMS = [
  { label: "Datos", text: "Lo que ya está en este navegador no se borra solo por quedarte sin red." },
  { label: "Pedido", text: "Sin red no se confirma ni se consulta un estado nuevo. No se inventa una guía ni una fecha." },
  { label: "Cuando vuelva la red", text: "Reintenta o abre la tienda. No cobra. Las cifras y el catálogo se piden otra vez al servidor." },
];
