import { CheckoutScreenHeaderCopy } from "@/components/store/checkout-screen-header-copy";
import { CheckoutScreenHeaderImage } from "@/components/store/checkout-screen-header-image";
export function CheckoutScreenHeader({ total }: { total: number }) {
  return (
    <section className="store-hero store-rise relative overflow-hidden rounded-[18px] border border-line bg-card" style={{ animationDelay: "40ms" }}>
      <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" /><div className="store-hero-glow pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div className="relative z-10 grid items-center gap-3 p-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(8.5rem,12.5rem)] sm:gap-4 sm:p-4">
        <CheckoutScreenHeaderCopy total={total} />
        <CheckoutScreenHeaderImage />
      </div>
    </section>
  );
}
