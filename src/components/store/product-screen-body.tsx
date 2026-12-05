import type { PublicProduct } from "@/server/catalog-store";
import { ProductGalleryColumn } from "@/components/store/product-gallery";
import { ProductScreenBodyInfo } from "@/components/store/product-screen-body-info";
import { ProductScreenBuyBox } from "@/components/store/product-screen-buy-box";
import type { useProductScreen } from "@/components/store/use-product-screen";

export const ProductScreenBody = ({
  product,
  buyFormId,
  screen,
  whatsapp,
  suggested = [],
  sameShipDiscountCop = 0,
}: {
  product: PublicProduct;
  buyFormId: string;
  screen: ReturnType<typeof useProductScreen>;
  whatsapp: string;
  suggested?: PublicProduct[];
  sameShipDiscountCop?: number;
}) => (
  <>
    <div className="mt-4 grid items-start gap-6 lg:grid-cols-2 lg:gap-12">
      <ProductGalleryColumn
        product={product}
        slides={screen.slides}
        photo={screen.photo}
        onPhotoChange={screen.setPhoto}
        onOpenLightbox={() => screen.setLightboxOpen(true)}
      />
      <ProductScreenBuyBox product={product} buyFormId={buyFormId} screen={screen} />
    </div>
    <ProductScreenBodyInfo
      product={product}
      screen={screen}
      whatsapp={whatsapp}
      suggested={suggested}
      sameShipDiscountCop={sameShipDiscountCop}
    />
  </>
);
