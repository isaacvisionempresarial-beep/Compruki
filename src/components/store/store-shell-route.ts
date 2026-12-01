/** Flags de ruta para el shell de tienda. */
export function storeShellRouteFlags(pathname: string) {
  const home = pathname === "/tienda";
  const order =
    pathname.startsWith("/tienda/pedido") ||
    pathname.startsWith("/tienda/consultar") ||
    pathname.startsWith("/tienda/condiciones");
  const cart = pathname.startsWith("/tienda/carrito") || pathname.startsWith("/tienda/pagar");
  const productPage = pathname.startsWith("/tienda/producto");
  /** Inicio, carrito y pago: mismo eje que las tarjetas. */
  const shellWidth = home || cart ? "max-w-5xl" : "max-w-7xl";
  return { home, order, cart, productPage, shellWidth };
}
