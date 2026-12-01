import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { seedCatalog, type CatalogProduct } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";

const dataFile = (name: string) => path.join(process.cwd(), "data", name);

/** En producción no se rehidrata desde data/*.json (evita split-brain). */
export function allowLocalJsonBootstrap() {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  return !/compruki\.com/i.test(site);
}

function readJsonArray<T>(file: string): T[] | null {
  try {
    const parsed: unknown = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
    return Array.isArray(parsed) ? (parsed as T[]) : null;
  } catch { return null; /* cae al seed o a vacío */ }
}

export function loadLocalCatalogOrSeed(): CatalogProduct[] {
  const parsed = readJsonArray<CatalogProduct>(dataFile("catalog.json"));
  return parsed && parsed.length > 0 ? parsed : seedCatalog();
}

export function loadLocalOrders(): StoreOrder[] { return readJsonArray<StoreOrder>(dataFile("orders.json")) ?? []; }
