"use client";

import { useState } from "react";
import { CATALOG_FILTERS, type CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export function useCatalogScreenFilter(initialFilter: CatalogFilterId) {
  return useState<CatalogFilterId>(() =>
    CATALOG_FILTERS.some((item) => item.id === initialFilter) ? initialFilter : "todos",
  );
}
