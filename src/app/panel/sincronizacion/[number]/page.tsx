import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SyncOrderPageBody } from "@/app/panel/sincronizacion/[number]/sync-order-page-body";
import { listOrders } from "@/server/order-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  const order = (await listOrders()).find((item) => item.number === decodeURIComponent(number));
  return { title: order ? `Sincronización ${order.number}` : "No encontrado" };
}

export default async function SyncOrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const order = (await listOrders()).find((item) => item.number === decodeURIComponent(number));
  if (!order) notFound();
  return <SyncOrderPageBody order={order} />;
}
