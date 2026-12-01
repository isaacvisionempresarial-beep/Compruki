import { notFound } from "next/navigation";
import { ProductScreen } from "@/components/store/product-screen";
import { getPublicProduct } from "@/server/catalog-store";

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
  const product = await getPublicProduct(sku);
  if (!product) notFound();
  return <ProductScreen product={product} fromCampaign={origen === "campana"} />;
}
