import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { StoreIdentity } from "@/lib/store-identity";

export function mapStoreIdentityRow(data: {
  name?: unknown;
  slug?: unknown;
  public_tagline?: unknown;
  public_whatsapp?: unknown;
}, tableReady: boolean): StoreIdentity {
  return {
    name: String(data.name ?? "").trim() || "Tienda piloto",
    slug: String(data.slug ?? "tienda-piloto"),
    tagline: String(data.public_tagline ?? "").trim(),
    whatsapp: normalizeCrmPhone(String(data.public_whatsapp ?? "")),
    tableReady,
  };
}

export function mapBasicStoreIdentity(data: {
  name?: unknown;
  slug?: unknown;
} | null | undefined): StoreIdentity {
  return {
    name: String(data?.name ?? "").trim() || "Tienda piloto",
    slug: String(data?.slug ?? "tienda-piloto"),
    tagline: "",
    whatsapp: "",
    tableReady: false,
  };
}
