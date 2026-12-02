import { StoreHomeHeroSectionGrid } from "@/components/store/store-home-hero-section-grid";
import type { PublicProduct } from "@/server/catalog-store";
import type { StoreIdentity } from "@/lib/store-identity";
export function StoreHomeHeroSection({ identity, tagline, contactHref, heroProduct }: { identity: StoreIdentity; tagline: string; contactHref: string | null; heroProduct: PublicProduct | null }) {
  return (
    <section className="store-hero elevate-1 store-rise relative overflow-hidden rounded-[20px] border border-line" aria-labelledby="tienda-marca" style={{ animationDelay: "40ms" }}>
      <div className="store-hero-glow" aria-hidden="true" />
      <StoreHomeHeroSectionGrid identity={identity} tagline={tagline} contactHref={contactHref} heroProduct={heroProduct} />
    </section>
  );
}
