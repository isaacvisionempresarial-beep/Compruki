import { StoreLayoutShell } from "@/app/tienda/layout-shell";
import { getCustomerSession } from "@/server/customer-auth";
import { getStoreIdentity } from "@/server/store-identity";
import { buyerLabel } from "@/app/tienda/layout-metadata";

export const dynamic = "force-dynamic";

export { generateMetadata } from "@/app/tienda/layout-metadata";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [identity, session] = await Promise.all([getStoreIdentity(), getCustomerSession()]);
  const accountLabel = session ? buyerLabel(session.profile.displayName, session.profile.email) : null;
  return <StoreLayoutShell identity={identity} accountLabel={accountLabel}>{children}</StoreLayoutShell>;
}
