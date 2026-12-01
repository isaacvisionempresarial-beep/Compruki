import type { Metadata } from "next";
import { getOrder } from "@/server/order-store";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ t?: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { t } = await searchParams;
  const generic = {
    title: "Pedido",
    description:
      "Consulta el estado con el número del pedido y el celular de la entrega. Sin guía ni fecha exacta.",
    robots: { index: false, follow: false },
  } as const;
  if (!t?.trim()) return generic;
  const order = await getOrder(id);
  if (!order || order.viewToken !== t) return generic;
  return { title: `Pedido ${order.number}`, description: generic.description, robots: generic.robots };
}
