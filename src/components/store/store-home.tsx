"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { storePublicTagline, type StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { StoreHomeHeroSection } from "@/components/store/store-home-hero-section";
import { StoreHomeMain } from "@/components/store/store-home-main";
export function StoreHome({ products, identity }: { products: PublicProduct[]; identity: StoreIdentity }) {
  return (
    <div className="store-home space-y-3">
      <StoreHomeHeroSection identity={identity} tagline={storePublicTagline(identity)} contactHref={identity.whatsapp ? whatsAppHref(identity.whatsapp, `Hola. Escribo por ${identity.name}.`) : null} heroProduct={products.find((product) => product.hasImage) ?? products[0] ?? null} />
      <StoreHomeMain products={products} />
    </div>
  );
}
