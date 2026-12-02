import type { PublicProduct } from "@/server/catalog-store";
import { ProductGalleryColumn } from "@/components/store/product-gallery";
import { ProductScreenBodyInfo } from "@/components/store/product-screen-body-info";
import { ProductScreenBuyBox } from "@/components/store/product-screen-buy-box";
import type { useProductScreen } from "@/components/store/use-product-screen";

export const ProductScreenBody = ({ product, buyFormId, screen }: { product: PublicProduct; buyFormId: string; screen: ReturnType<typeof useProductScreen> }) => (
  <>
    <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)]">
      <ProductScreenBuyBox product={product} buyFormId={buyFormId} screen={screen} />
      <ProductGalleryColumn product={product} slides={screen.slides} photo={screen.photo} onPhotoChange={screen.setPhoto} onOpenLightbox={() => screen.setLightboxOpen(true)} />
    </div>
    <ProductScreenBodyInfo product={product} screen={screen} />
  </>
);
