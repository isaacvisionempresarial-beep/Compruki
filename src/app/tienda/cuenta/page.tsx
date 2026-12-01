import type { Metadata } from "next";
import { AccountScreen } from "@/components/store/account-screen";
import { bootErrorMessage } from "@/app/tienda/cuenta/boot-error";
import { loadAccountPage } from "@/app/tienda/cuenta/page-load";

export const metadata: Metadata = {
  title: "Tu cuenta",
  description: "Entra o crea cuenta para pedir, guardar el carrito y ver tus pedidos.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CustomerAccountPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string; modo?: string }> }) {
  const params = await searchParams;
  const { nextPath, session, orders } = await loadAccountPage(params.next);

  return (
    <div className="store-rise py-2" style={{ animationDelay: "40ms" }}>
      <AccountScreen
        nextPath={nextPath} signedIn={Boolean(session)}
        displayName={session?.profile.displayName} email={session?.profile.email}
        phone={session?.profile.phone} emailOrderUpdates={session?.profile.emailOrderUpdates}
        orders={orders} bootError={bootErrorMessage(params.error)} initialMode={params.modo === "nueva-clave" ? "nueva-clave" : "login"}
      />
    </div>
  );
}
