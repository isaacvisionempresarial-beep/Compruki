import type { PublicProduct } from "@/server/catalog-store";
import { ProductBeforeOrderSections, ProductDescriptionSection, ProductHighlightsSection, ProductScreenFooterNav } from "@/components/store/product-detail-sections";
import { ProductPhotoLightbox } from "@/components/store/product-gallery";
import type { useProductScreen } from "@/components/store/use-product-screen";

export const ProductScreenBodyInfo = ({ product, screen }: { product: PublicProduct; screen: ReturnType<typeof useProductScreen> }) => (
  <>
    <ProductHighlightsSection pieces={screen.pieces} />
    <ProductDescriptionSection descriptionIsLong={screen.descriptionIsLong} descriptionParagraphs={screen.descriptionParagraphs} />
    <ProductBeforeOrderSections product={product} /><ProductScreenFooterNav />

    <ProductPhotoLightbox product={product} slides={screen.slides} photo={screen.photo} onPhotoChange={screen.setPhoto} lightboxOpen={screen.lightboxOpen} onLightboxOpenChange={screen.setLightboxOpen} dialogRef={screen.dialogRef} />
  </>
);
