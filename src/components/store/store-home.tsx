"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { storePublicTagline, type StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { StoreHomeHeroSection } from "@/components/store/store-home-hero-section";
import { StoreHomeMain } from "@/components/store/store-home-main";

export function StoreHome({ products, identity }: { products: PublicProduct[]; identity: StoreIdentity }) {
  const contactHref = identity.whatsapp ? whatsAppHref(identity.whatsapp, `Hola. Escribo por ${identity.name}.`) : null;
  const heroProduct = products.find((product) => product.hasImage) ?? products[0] ?? null;

  return (
    <div className="store-home space-y-3">
      <StoreHomeHeroSection identity={identity} tagline={storePublicTagline(identity)} contactHref={contactHref} heroProduct={heroProduct} />
      <StoreHomeMain products={products} />
    </div>
  );
}
