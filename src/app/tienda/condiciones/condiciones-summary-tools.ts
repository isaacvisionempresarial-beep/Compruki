export const toolBase = "inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold";
const outline = "border border-line bg-canvas";
export const tools = [
  { href: "/tienda", title: "Volver no registra pedido ni cobra.", label: "Volver a la tienda", tone: "bg-primary text-on-dark" },
  { href: "/tienda/consultar", title: "Consultar no cobra ni cambia el total guardado.", label: "Consultar pedido", tone: outline },
  { href: "/tienda/privacidad", title: "Leerla no registra pedido ni cobra.", label: "Privacidad", tone: outline },
];
