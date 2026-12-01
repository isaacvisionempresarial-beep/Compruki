import type { CatalogAsset } from "@/lib/catalog-types";

export const seedCatalogBase = {
  externalRef: "",
  category: "",
  image: null,
  assets: [] as CatalogAsset[],
  variants: [] as string[],
  highlights: "",
  answers: "",
  createdAt: "2026-11-01T09:00:00-05:00",
  updatedAt: "2026-11-02T11:30:00-05:00",
};
