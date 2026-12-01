import { fontClassName } from "@/app/layout-fonts";
import { RootChrome } from "@/app/layout-chrome";
import { rootMetadata, rootViewport } from "@/app/layout-metadata";
import "./globals.css";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body className={fontClassName}>
        <RootChrome>{children}</RootChrome>
      </body>
    </html>
  );
}
