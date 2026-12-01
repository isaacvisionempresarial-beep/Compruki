import type { Metadata } from "next";
import { AccountScreen } from "@/components/store/account-screen";
import { getCustomerSession } from "@/server/customer-auth";
import { listOrdersForCustomer } from "@/server/customer-orders";
import { bootErrorMessage } from "@/app/tienda/cuenta/boot-error";

export const metadata: Metadata = {
  title: "Tu cuenta",
  description: "Entra o crea cuenta para pedir, guardar el carrito y ver tus pedidos.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CustomerAccountPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string; modo?: string }> }) {

  const params = await searchParams;
  const nextPath =
    params.next?.startsWith("/") && !params.next.startsWith("//") && !params.next.startsWith("/panel")
      ? params.next
      : "/tienda/pagar";
  const session = await getCustomerSession();
  const orders = session ? await listOrdersForCustomer(session.user.id) : [];
  const initialMode = params.modo === "nueva-clave" ? "nueva-clave" : "login";

  return (
    <div className="store-rise py-2" style={{ animationDelay: "40ms" }}>
      <AccountScreen
        nextPath={nextPath}
        signedIn={Boolean(session)}
        displayName={session?.profile.displayName}
        email={session?.profile.email}
        phone={session?.profile.phone}
        emailOrderUpdates={session?.profile.emailOrderUpdates}
        orders={orders}
        bootError={bootErrorMessage(params.error)}
        initialMode={initialMode}
      />
    </div>
  );
}
