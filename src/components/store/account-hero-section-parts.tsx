export const AccountHeroText = ({ eyebrow, title, note }: { eyebrow: string; title: string; note: string }) => (
  <div className="min-w-0">
    <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">{eyebrow}</p>
    <h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">{title}</h1>
    <p className="mt-1.5 text-sm leading-5 text-muted">{note}</p>
  </div>
);

export const AccountHeroImage = () => (
  <div className="relative isolate mx-auto w-full max-w-[12.5rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/store/account-hero.jpg?v=1" alt="" width={640} height={360} decoding="async" className="h-24 w-full rounded-[14px] object-cover object-center ring-1 ring-line/80 sm:h-28" />
  </div>
);
