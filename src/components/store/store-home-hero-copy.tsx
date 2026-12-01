import { BrandLogo } from "@/components/brand/brand-logo";
import { StoreHomeHeroCtas } from "@/components/store/store-home-hero-ctas";
import type { StoreIdentity } from "@/lib/store-identity";
export function StoreHomeHeroCopy({ identity, tagline, contactHref }: { identity: StoreIdentity; tagline: string; contactHref: string | null }) {
  return (
    <div className="flex min-w-0 flex-col justify-center">
      <div id="tienda-marca"><BrandLogo className="h-11 max-w-[15rem] sm:h-12 sm:max-w-[17rem]" priority /></div>
      <p className="mt-2 text-sm font-semibold text-ink">{identity.name}</p>
      <h1 className="store-display mt-2.5 max-w-[12ch] text-[2.35rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-ink sm:text-[3rem]">Pagas al recibir</h1>
      <p className="mt-3 max-w-md text-sm leading-5 text-muted">{tagline}</p>
      <StoreHomeHeroCtas contactHref={contactHref} />
    </div>
  );
}
