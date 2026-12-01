"use client";

import { useId } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBox } from "@/components/store/product-buy-box";
import {
  ProductBeforeOrderSections,
  ProductDescriptionSection,
  ProductHighlightsSection,
  ProductScreenFooterNav,
} from "@/components/store/product-detail-sections";
import { ProductGalleryColumn, ProductPhotoLightbox } from "@/components/store/product-gallery";
import { ProductScreenHeader } from "@/components/store/product-screen-header";
import { useProductScreen } from "@/components/store/use-product-screen";

export function ProductScreen({ product, fromCampaign = false }: { product: PublicProduct; fromCampaign?: boolean }) {
  const buyFormId = useId();
  const screen = useProductScreen(product, fromCampaign);

  return (
    <article>
      <ProductScreenHeader product={product} />

      <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)]">
        <ProductBuyBox
          product={product}
          buyFormId={buyFormId}
          descriptionParagraphs={screen.descriptionParagraphs}
          descriptionIsLong={screen.descriptionIsLong}
          quantity={screen.quantity}
          onQuantityChange={screen.setQuantity}
          variant={screen.variant}
          onVariantChange={screen.selectVariant}
          variantError={screen.variantError}
          added={screen.added}
          needsSizeChoice={screen.needsSizeChoice}
          canBuy={screen.canBuy}
          sizeLabelCap={screen.sizeLabelCap}
          nextQuantity={screen.nextQuantity}
          capped={screen.capped}
          already={screen.already}
          onAddToCart={screen.addToCart}
          onGoCheckout={screen.goCheckout}
        />
        <ProductGalleryColumn
          product={product}
          slides={screen.slides}
          photo={screen.photo}
          onPhotoChange={screen.setPhoto}
          onOpenLightbox={() => screen.setLightboxOpen(true)}
        />
      </div>

      <ProductHighlightsSection pieces={screen.pieces} />
      <ProductDescriptionSection
        descriptionIsLong={screen.descriptionIsLong}
        descriptionParagraphs={screen.descriptionParagraphs}
      />
      <ProductBeforeOrderSections product={product} />
      <ProductScreenFooterNav />

      <ProductPhotoLightbox
        product={product}
        slides={screen.slides}
        photo={screen.photo}
        onPhotoChange={screen.setPhoto}
        lightboxOpen={screen.lightboxOpen}
        onLightboxOpenChange={screen.setLightboxOpen}
        dialogRef={screen.dialogRef}
      />
    </article>
  );
}