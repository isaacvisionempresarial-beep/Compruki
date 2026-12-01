export function CartHeroImage() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[14rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/store/cart-hero.jpg?v=2" alt="" width={640} height={360} decoding="async"
        className="h-28 w-full rounded-[16px] object-cover object-center ring-1 ring-line/80 sm:h-32"
      />
    </div>
  );
}
