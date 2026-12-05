import { notFound } from "next/navigation";
import { ProductScreen } from "@/components/store/product-screen";
import { listPublicProductsSameDropiShip } from "@/lib/dropi-ship-group";
import { getPublicProduct, listPublicProducts } from "@/server/catalog-store";
import { getStoreIdentity } from "@/server/store-identity";

export const dynamic = "force-dynamic";
export { generateMetadata } from "@/app/tienda/producto/[sku]/page-metadata";

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ sku: string }>;
  searchParams: Promise<{ origen?: string }>;
}) {
  const { sku } = await params;
  const { origen } = await searchParams;
  const [product, identity, catalog] = await Promise.all([
    getPublicProduct(sku),
    getStoreIdentity(),
    listPublicProducts(),
  ]);
  if (!product) notFound();
  const suggested = listPublicProductsSameDropiShip(catalog, product);
  return (
    <ProductScreen
      product={product}
      fromCampaign={origen === "campana"}
      whatsapp={identity.whatsapp}
      suggested={suggested}
    />
  );
}
