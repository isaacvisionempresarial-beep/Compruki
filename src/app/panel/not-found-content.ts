export const notFoundBody =
  "El pedido o el producto no aparece con esa dirección. No se anotó ni se borró nada. No cobra ni cambia pedidos. Dropi no está conectado.";

export const notFoundActions = [
  { href: "/panel/pedidos", label: "Ir a pedidos", title: "", primary: true },
  { href: "/panel/catalogo", label: "Ir al catálogo", title: "Abrirlo no cobra ni cambia el precio ni la publicación." },
  { href: "/panel", label: "Panel principal", title: "Abrirlo no cobra ni cambia pedidos." },
];

export const notFoundAside = [
  { label: "Pedidos", text: "Confirmar, anotar datos y seguir el estado. Dropi no está conectado." },
  { label: "Catálogo", text: "Fichas, precios y publicación de lo que se vende en la tienda." },
  { label: "Sincronización", text: "Dropi no está conectado. El número se anota a mano; anotarlo no crea el pedido ahí." },
];
