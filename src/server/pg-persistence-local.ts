import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { seedCatalog, type CatalogProduct } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";

const catalogFile = path.join(process.cwd(), "data", "catalog.json");
const ordersFile = path.join(process.cwd(), "data", "orders.json");

/** En producción no se rehidrata desde data/*.json (evita split-brain). */
export function allowLocalJsonBootstrap() {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  return !/compruki\.com/i.test(site);
}

export function loadLocalCatalogOrSeed(): CatalogProduct[] {
  try {
    if (existsSync(catalogFile)) {
      const parsed = JSON.parse(readFileSync(catalogFile, "utf8")) as CatalogProduct[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // cae al seed
  }
  return seedCatalog();
}

export function loadLocalOrders(): StoreOrder[] {
  try {
    if (!existsSync(ordersFile)) return [];
    const parsed = JSON.parse(readFileSync(ordersFile, "utf8")) as StoreOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}