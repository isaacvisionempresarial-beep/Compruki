import type { Metadata } from "next";
import { storePublicTagline } from "@/lib/store-identity";
import { getStoreIdentity } from "@/server/store-identity";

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

export function buyerLabel(displayName: string, email: string) {
  const first = displayName.trim().split(/\s+/).filter(Boolean)[0];
  if (first) return first.slice(0, 18);
  const local = email.split("@")[0]?.trim();
  return (local || "Cuenta").slice(0, 18);
}
