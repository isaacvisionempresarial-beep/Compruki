import { Outfit } from "next/font/google";
import { CartProvider } from "@/components/store/cart-state";
import { StoreShell } from "@/components/store/store-shell";
import { getCustomerSession } from "@/server/customer-auth";
import { getStoreIdentity } from "@/server/store-identity";
import { buyerLabel } from "@/app/tienda/layout-metadata";

export const dynamic = "force-dynamic";

export { generateMetadata } from "@/app/tienda/layout-metadata";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [identity, session] = await Promise.all([getStoreIdentity(), getCustomerSession()]);
  const accountLabel = session
    ? buyerLabel(session.profile.displayName, session.profile.email)
    : null;
  return (
    <div className={outfit.variable}>
      <CartProvider>
        <StoreShell identity={identity} accountLabel={accountLabel}>
          {children}
        </StoreShell>
      </CartProvider>
    </div>
  );
}
