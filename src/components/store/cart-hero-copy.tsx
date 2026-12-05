import { CartLoyaltyBanner } from "@/components/store/cart-loyalty-banner";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export function CartHeroCopy({
  buyerName,
  loyalty,
}: {
  buyerName?: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
}) {
  return (
    <div className="min-w-0 max-w-xl">
      <h1 className="store-display text-[1.9rem] leading-tight font-bold tracking-[-0.02em] lg:text-[2.25rem]">
        Tu carrito
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">
        Precios publicados · Pagas al recibir · Envío incluido. Productos del mismo distribuidor Dropi salen juntos; si mezclas distribuidores, serán envíos separados. Todavía no es un pedido.
      </p>
      {buyerName ? <p className="mt-2 text-sm font-semibold text-accent-strong">Sesión: {buyerName}</p> : null}
      {loyalty ? <CartLoyaltyBanner balance={loyalty.balance} settings={loyalty.settings} /> : null}
    </div>
  );
}
