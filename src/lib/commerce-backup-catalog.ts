import { productMargin, publicationLabel, type CatalogProduct } from "@/lib/catalog";
import { csv } from "@/lib/commerce-backup-format";

export type BackupProduct = Pick<
  CatalogProduct,
  "sku" | "title" | "price" | "cost" | "shipping" | "commissions" | "published" | "available" | "externalRef"
>;

export function catalogToBackupCsv(products: BackupProduct[]) {
  const rows = [...products].sort((left, right) => left.sku.localeCompare(right.sku, "es"));
  return csv(
    ["sku", "titulo", "precio_publicado", "costo", "envio_estimado", "comisiones", "margen_estimado", "publicacion", "referencia_externa"],
    rows.map((product) => [
      product.sku,
      product.title,
      product.price,
      product.cost,
      product.shipping,
      product.commissions,
      productMargin(product),
      publicationLabel(product),
      product.externalRef,
    ]),
  );
}
