export function LookupScreenHeroImage() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[12.5rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/store/lookup-hero.jpg?v=1" alt="" width={640} height={360} decoding="async"
        className="h-24 w-full rounded-[14px] object-cover object-center ring-1 ring-line/80 sm:h-28"
      />
    </div>
  );
}
