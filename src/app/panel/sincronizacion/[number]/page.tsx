import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SyncOrderPageBody } from "@/app/panel/sincronizacion/[number]/sync-order-page-body";
import { findSyncOrder } from "@/app/panel/sincronizacion/[number]/sync-order-page-find";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const order = await findSyncOrder(params);
  return { title: order ? `Sincronización ${order.number}` : "No encontrado" };
}
export default async function SyncOrderPage({ params }: { params: Promise<{ number: string }> }) {
  const order = await findSyncOrder(params);
  if (!order) notFound();
  return <SyncOrderPageBody order={order} />;
}
