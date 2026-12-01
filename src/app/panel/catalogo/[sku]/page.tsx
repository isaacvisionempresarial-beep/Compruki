import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductEditorPage } from "@/components/panel/product-editor-page";
import { getCatalogProduct } from "@/server/catalog-store";
import { loadCatalogProductPage } from "@/app/panel/catalogo/[sku]/page-load";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const product = await getCatalogProduct((await params).sku);
  return { title: product ? product.title : "No encontrado" };
}

export default async function CatalogProductPage({ params }: { params: Promise<{ sku: string }> }) {
  const data = await loadCatalogProductPage((await params).sku);
  if (!data) notFound();
  return <ProductEditorPage {...data} />;
}
