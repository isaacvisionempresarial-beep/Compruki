import { randomUUID } from "node:crypto";
import { existsSync, unlinkSync } from "node:fs";
import {
  bogotaNow,
  changeSummary,
  isSizeKind,
  MAX_PRODUCT_IMAGES,
  normalizeAssets,
  validateProduct,
  type CatalogProduct,
  type ProductDraft,
} from "@/lib/catalog";
import { DEMO_USER } from "@/lib/demo-account";
import {
  applyMedia,
  emptyMedia,
  readProducts,
  writeProducts,
  type MediaUpdate,
} from "@/server/catalog-store-io";
import {
  localAssetPath,
  mediaObjectKey,
  removeAllProductMedia,
  removeProductMediaKeys,
  uploadProductMedia,
} from "@/server/product-media";
import { getPilotTenantId } from "@/server/tenant";

export async function deleteProduct(id: string, relatedOrderCount: number) {
  const products = await readProducts();
  const current = products.find((product) => product.id === id);
  if (!current) return { error: "Ese producto ya no está en el catálogo.", deleted: false as const, orderCount: 0 };

  const orderCount = Math.max(0, Math.floor(relatedOrderCount));
  if (orderCount > 0) {
    return {
      error:
        orderCount === 1
          ? "Hay 1 pedido con este producto. No se puede eliminar; márcalo como no disponible."
          : `Hay ${orderCount} pedidos con este producto. No se puede eliminar; márcalo como no disponible.`,
      deleted: false as const,
      orderCount,
    };
  }

  await writeProducts(products.filter((product) => product.id !== current.id));
  try {
    await removeAllProductMedia(current.id);
  } catch {
    // Si el bucket aún no existe, al menos limpia disco local.
  }
  for (const asset of current.assets) {
    const local = localAssetPath(current.id, asset.id);
    if (local && existsSync(local)) unlinkSync(local);
  }
  const cover = localAssetPath(current.id, "portada");
  if (cover && existsSync(cover)) unlinkSync(cover);
  return { error: null, deleted: true as const, orderCount: 0, sku: current.sku };
}

export async function deactivateProduct(id: string, actorName = DEMO_USER.name) {
  const products = await readProducts();
  const current = products.find((product) => product.id === id);
  if (!current) return { error: "Ese producto ya no está en el catálogo.", product: null };

  if (!current.available) return { error: null, product: current };

  const draft: ProductDraft = {
    id: current.id,
    title: current.title,
    description: current.description,
    highlights: current.highlights,
    answers: current.answers,
    sku: current.sku,
    externalRef: current.externalRef,
    category: current.category,
    price: current.price,
    cost: current.cost,
    shipping: current.shipping,
    commissions: current.commissions,
    published: current.published,
    available: false,
    variants: current.variants,
    sizeKind: current.sizeKind ?? "",
  };
  return saveProduct(draft, actorName);
}

export async function saveProduct(
  draft: ProductDraft,
  actorName = DEMO_USER.name,
  media: MediaUpdate = emptyMedia(),
  historyLead = "",
) {
  const products = await readProducts();
  const error = validateProduct(draft, products);
  if (error) return { error, product: null };

  const current = draft.id ? products.find((product) => product.id === draft.id) : undefined;
  if (draft.id && !current) return { error: "Ese producto ya no está en el catálogo.", product: null };

  const now = bogotaNow();
  const productId = current?.id ?? `prd_${randomUUID().slice(0, 8)}`;
  const applied = applyMedia(current, productId, media);
  if (applied.error) return { error: applied.error, product: null };

  const parts = [historyLead.trim(), changeSummary(current ?? null, draft), ...applied.notes];
  const moneySame =
    !!current &&
    current.price === draft.price &&
    current.cost === draft.cost &&
    current.shipping === draft.shipping &&
    current.commissions === draft.commissions &&
    current.published === draft.published;
  if (moneySame && parts.some((part) => part.trim())) {
    parts.push("El precio y la publicación no cambiaron.");
  }
  const note = parts.filter(Boolean).join(" ");
  const cashNote = "No es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";
  const summary = note ? `${note} ${cashNote}` : `Alta del producto. ${cashNote}`;
  const next: CatalogProduct = {
    id: productId,
    title: draft.title.trim(),
    description: draft.description.trim(),
    highlights: draft.highlights.trim(),
    answers: draft.answers.trim(),
    sku: draft.sku.trim().toUpperCase(),
    externalRef: draft.externalRef.trim(),
    category: draft.category.trim(),
    price: draft.price,
    cost: draft.cost,
    shipping: draft.shipping,
    commissions: draft.commissions,
    published: draft.published,
    available: draft.available,
    image: applied.image,
    assets: applied.assets,
    variants: draft.variants,
    ...(draft.variants.length > 0 && isSizeKind(draft.sizeKind) ? { sizeKind: draft.sizeKind } : {}),
    createdAt: current?.createdAt ?? now,
    updatedAt: now,
    history: current?.history ?? [],
  };

  if (!current || note) {
    next.history = [
      ...next.history,
      {
        id: `his_${randomUUID().slice(0, 8)}`,
        changedAt: now,
        actorName,
        price: next.price,
        cost: next.cost,
        shipping: next.shipping,
        commissions: next.commissions,
        published: next.published,
        available: next.available,
        summary,
      },
    ];
  }

  try {
    for (const file of applied.writes) {
      await uploadProductMedia(productId, file.assetId, file.bytes, file.contentType);
    }
    if (applied.removes.length > 0) {
      const tenantId = await getPilotTenantId();
      await removeProductMediaKeys(
        applied.removes.map((item) => mediaObjectKey(tenantId, productId, item.assetId, item.contentType)),
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar la media.";
    return { error: message, product: null };
  }

  const stored = current ? products.map((product) => (product.id === current.id ? next : product)) : [next, ...products];
  await writeProducts(stored);
  for (const item of applied.removes) {
    const local = localAssetPath(productId, item.assetId);
    if (local && existsSync(local)) unlinkSync(local);
  }
  return { error: null, product: next };
}
