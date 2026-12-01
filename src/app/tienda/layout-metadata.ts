import type { Metadata } from "next";
import { storePublicTagline } from "@/lib/store-identity";
import { getStoreIdentity } from "@/server/store-identity";

export { buyerLabel } from "@/app/tienda/layout-buyer-label";

export async function generateMetadata(): Promise<Metadata> {
  const identity = await getStoreIdentity();
  const description = storePublicTagline(identity);
  return {
    title: {
      default: identity.name,
      template: `%s · ${identity.name}`,
    },
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${identity.name} · COMPRUKI`,
      description,
      locale: "es_CO",
      type: "website",
      url: "/tienda",
    },
    twitter: {
      card: "summary_large_image",
      title: `${identity.name} · COMPRUKI`,
      description,
    },
  };
}
