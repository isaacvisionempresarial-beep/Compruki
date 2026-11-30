export function CartHeroSection({ buyerName }: { buyerName?: string | null }) {
  return (
    <section
      className="store-hero store-rise relative overflow-hidden rounded-[20px] border border-line bg-card"
      style={{ animationDelay: "40ms" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" />
      <div className="store-hero-glow pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative z-10 grid items-center gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,14rem)] sm:gap-4 sm:p-5">
        <div className="min-w-0 max-w-md">
          <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Tu selección</p>
          <h1 className="store-display mt-1.5 text-[1.85rem] leading-tight font-extrabold tracking-[-0.03em]">Carrito</h1>
          <p className="mt-1.5 text-sm leading-5 text-muted">
            Precios publicados · Pagas al recibir · Envío aparte. Todavía no es un pedido.
          </p>
          {buyerName ? (
            <p className="mt-2 text-sm font-semibold text-accent-strong">
              Sesión: {buyerName}
            </p>
          ) : null}
        </div>
        <div className="relative isolate mx-auto w-full max-w-[14rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/store/cart-hero.jpg?v=2"
            alt=""
            width={640}
            height={360}
            decoding="async"
            className="h-28 w-full rounded-[16px] object-cover object-center ring-1 ring-line/80 sm:h-32"
          />
        </div>
      </div>
    </section>
  );
}