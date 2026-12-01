import { OfflineNotice } from "@/components/offline-notice";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

export function RootChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a className="skip-link" href="#contenido" title="Saltar no cobra ni cambia el carrito.">
        Saltar al contenido
      </a>
      <OfflineNotice />
      {children}
      <ServiceWorkerRegister />
    </>
  );
}
