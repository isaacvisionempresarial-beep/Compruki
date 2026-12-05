import { AccountScreen } from "@/components/store/account-screen";
import { bootErrorMessage } from "@/app/tienda/cuenta/boot-error";
import { loadAccountPage } from "@/app/tienda/cuenta/page-load";

export async function renderAccountPage(params: { next?: string; error?: string; modo?: string }) {
  const { nextPath, session, orders, loyalty } = await loadAccountPage(params.next);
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
        loyalty={loyalty}
        bootError={bootErrorMessage(params.error)}
        initialMode={params.modo === "nueva-clave" ? "nueva-clave" : "login"}
      />
    </div>
  );
}
