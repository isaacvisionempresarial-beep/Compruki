import { Outfit } from "next/font/google";
import { CartProvider } from "@/components/store/cart-state";
import { StoreShell } from "@/components/store/store-shell";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

type Identity = React.ComponentProps<typeof StoreShell>["identity"];

export function StoreLayoutShell({ identity, accountLabel, children }: { identity: Identity; accountLabel: string | null; children: React.ReactNode }) {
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
