import { existsSync, unlinkSync } from "node:fs";
import { localAssetPath } from "@/server/product-media";

export function unlinkLocalRemovedAssets(productId: string, removes: Array<{ assetId: string }>) {
  for (const item of removes) {
    const local = localAssetPath(productId, item.assetId);
    if (local && existsSync(local)) unlinkSync(local);
  }
}
