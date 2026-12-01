import type { PublicProduct } from "@/server/catalog-store";

export type StoreHomeCatalogSectionProps = {
  products: PublicProduct[];
  visible: PublicProduct[];
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: [string, string][];
  hasUncategorized: boolean;
};
