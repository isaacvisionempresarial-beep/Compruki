import { CartHeroCopy } from "@/components/store/cart-hero-copy";
import { CartHeroImage } from "@/components/store/cart-hero-image";
export function CartHeroSection({ buyerName }: { buyerName?: string | null }) {
  return (
    <section className="store-hero store-rise relative overflow-hidden rounded-[20px] border border-line bg-card" style={{ animationDelay: "40ms" }}>
      <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" />
      <div className="store-hero-glow pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative z-10 grid items-center gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,14rem)] sm:gap-4 sm:p-5">
        <CartHeroCopy buyerName={buyerName} />
        <CartHeroImage />
      </div>
    </section>
  );
}
