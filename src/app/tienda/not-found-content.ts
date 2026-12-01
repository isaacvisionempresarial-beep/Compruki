export const notFoundBody =
  "El producto o el pedido no está publicado aquí, o el enlace ya no sirve. El carrito de este navegador no cambia. No cobra.";

export const notFoundActions = [
  { href: "/tienda", label: "Ver productos", title: "Verlos no cambia los precios publicados ni crea un pedido.", primary: true },
  { href: "/tienda/consultar", label: "Consultar un pedido", title: "Consultar no cobra ni cambia el total guardado." },
  { href: "/tienda/carrito", label: "Ver carrito", title: "Abrirlo no cobra ni registra un pedido." },
];

export const notFoundAside = [
  { label: "Productos", text: "Solo se muestran los publicados y revisados por la tienda. El precio publicado no cambia." },
  { label: "Pedidos", text: "Se abren con el número y el celular de la entrega. Sin guía ni fecha exacta." },
  { label: "Pago", text: "Nadie cobra en COMPRUKI. Pagas al recibir el precio publicado. Confirmar no cobra." },
];
