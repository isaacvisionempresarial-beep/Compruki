import type { PublicProduct } from "@/server/catalog-store";
import {
  ProductBeforeOrderSections,
  ProductDescriptionSection,
  ProductHighlightsSection,
  ProductScreenFooterNav,
} from "@/components/store/product-detail-sections";
import { ProductIncludesSection } from "@/components/store/product-includes-section";
import { ProductPhotoLightbox } from "@/components/store/product-gallery";
import { ProductSuggestedSection } from "@/components/store/product-suggested-section";
import type { useProductScreen } from "@/components/store/use-product-screen";

export const ProductScreenBodyInfo = ({
  product,
  screen,
  whatsapp,
  suggested = [],
}: {
  product: PublicProduct;
  screen: ReturnType<typeof useProductScreen>;
  whatsapp: string;
  suggested?: PublicProduct[];
}) => (
  <>
    <ProductHighlightsSection pieces={screen.pieces} />
    <ProductIncludesSection includes={product.includes} usage={product.usage} />
    <ProductDescriptionSection
      descriptionIsLong={screen.descriptionIsLong}
      descriptionParagraphs={screen.descriptionParagraphs}
    />
    <ProductBeforeOrderSections product={product} whatsapp={whatsapp} />
    <ProductSuggestedSection
      products={suggested}
      groupLabel={product.dropiShipGroupLabel || product.dropiShipGroupId || undefined}
    />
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
  </>
);
