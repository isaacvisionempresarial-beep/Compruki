import type { ExplorerShortlist } from "@/server/agent-explorer";
import { products } from "@/server/agent-explorer-test-products";

export function openaiFajaShortlist(): ExplorerShortlist {
  return {
    query: "faja",
    category: "",
    sourceLabel: "Catálogo local de la tienda piloto",
    dropiLive: false,
    categories: ["Ropa"],
    results: [products[1]],
    via: "openai",
    costEstimateCop: 7,
    bullets: ["ok"],
  };
}
