import type { DropiCapabilityId } from "@/lib/dropi-provider-block";

export type DropiQueuedJob = {
  orderId: string;
  orderNumber: string;
  status: "bloqueado" | "conciliado" | "aviso";
  detail: string;
};

export type DropiConnectionState = {
  tableReady: boolean;
  status: "sin_autorizacion";
  passwordStored: false;
  tokenStored: false;
  appRegistered: false;
  detail: string;
};

export type DropiQueueSnapshot = {
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
};

export type DropiEnqueueState = { error: string | null; message: string | null };

export type { DropiCapabilityId };
