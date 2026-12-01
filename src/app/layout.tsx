import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { OfflineNotice } from "@/components/offline-notice";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { rootMetadata, rootViewport } from "@/app/layout-metadata";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body className={`${jakarta.variable} ${outfit.variable} font-sans antialiased`}>
        <a className="skip-link" href="#contenido" title="Saltar no cobra ni cambia el carrito.">
          Saltar al contenido
        </a>
        <OfflineNotice />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
