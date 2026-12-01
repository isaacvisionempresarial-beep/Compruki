import type { Metadata } from "next";
import { renderAccountPage } from "@/app/tienda/cuenta/page-body";

export const metadata: Metadata = {
  title: "Tu cuenta",
  description: "Entra o crea cuenta para pedir, guardar el carrito y ver tus pedidos.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CustomerAccountPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string; modo?: string }> }) {
  return renderAccountPage(await searchParams);
}
