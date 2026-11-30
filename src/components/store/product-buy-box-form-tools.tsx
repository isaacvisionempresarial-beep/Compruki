import type { PublicProduct } from "@/server/catalog-store";

export function ProductBuyBoxFormTools({
  product,
  canBuy,
  needsSizeChoice,
  onGoCheckout,
  onAddToCart,
}: {
  product: PublicProduct;
  canBuy: boolean;
  needsSizeChoice: boolean;
  onGoCheckout: () => void;
  onAddToCart: () => void;
}) {
  return (
  <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
    <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
    <button
      type="button"
      disabled={!canBuy}
      title="Pedirlo lleva al pago. No confirma el pedido ni cobra."
      className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] bg-primary px-4 text-sm font-extrabold text-on-dark transition-colors enabled:hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55"
      onClick={(event) => {
        event.preventDefault();
        onGoCheckout();
      }}
    >
      {needsSizeChoice
        ? product.sizeKind === "tamano"
          ? "Elige el tamaño"
          : "Elige la talla"
        : "Pedir · pagas al recibir"}
    </button>
    <button
      type="button"
      disabled={!canBuy}
      title="Agregarlo no registra pedido ni cobra."
      className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink transition-colors enabled:hover:border-accent enabled:hover:bg-accent-tint disabled:cursor-not-allowed disabled:opacity-55"
      onClick={(event) => {
        event.preventDefault();
        onAddToCart();
      }}
    >
      Agregar al carrito
    </button>
  </nav>
  );
}