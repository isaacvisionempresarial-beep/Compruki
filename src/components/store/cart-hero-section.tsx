import { CartHeroCopy } from "@/components/store/cart-hero-copy";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export function CartHeroSection({
  buyerName,
  loyalty,
}: {
  buyerName?: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
}) {
  return (
    <section className="store-rise" style={{ animationDelay: "40ms" }}>
      <CartHeroCopy buyerName={buyerName} loyalty={loyalty} />
    </section>
  );
}
