import type { PublicProduct } from "@/server/catalog-store";
import { ProductBeforeOrderSections, ProductDescriptionSection, ProductHighlightsSection, ProductScreenFooterNav } from "@/components/store/product-detail-sections";
import { ProductGalleryColumn, ProductPhotoLightbox } from "@/components/store/product-gallery";
import { ProductScreenBuyBox } from "@/components/store/product-screen-buy-box";
import type { useProductScreen } from "@/components/store/use-product-screen";

export function ProductScreenBody({ product, buyFormId, screen }: { product: PublicProduct; buyFormId: string; screen: ReturnType<typeof useProductScreen> }) {
  return (
    <>
      <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)]">
        <ProductScreenBuyBox product={product} buyFormId={buyFormId} screen={screen} />
        <ProductGalleryColumn product={product} slides={screen.slides} photo={screen.photo} onPhotoChange={screen.setPhoto} onOpenLightbox={() => screen.setLightboxOpen(true)} />
      </div>

      <ProductHighlightsSection pieces={screen.pieces} />
      <ProductDescriptionSection descriptionIsLong={screen.descriptionIsLong} descriptionParagraphs={screen.descriptionParagraphs} />
      <ProductBeforeOrderSections product={product} /><ProductScreenFooterNav />

      <ProductPhotoLightbox product={product} slides={screen.slides} photo={screen.photo} onPhotoChange={screen.setPhoto} lightboxOpen={screen.lightboxOpen} onLightboxOpenChange={screen.setLightboxOpen} dialogRef={screen.dialogRef} />
    </>
  );
}
