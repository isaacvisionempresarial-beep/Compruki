import type { User } from "@supabase/supabase-js";

export type CustomerProfile = {
  userId: string;
  tenantId: string;
  displayName: string;
  phone: string;
  emailOrderUpdates: boolean;
  email: string;
};

export type CustomerSession = {
  user: User;
  profile: CustomerProfile;
};

export type RegisteredStoreAccount = {
  userId: string;
  email: string;
  displayName: string;
  phone: string;
  provider: string;
  createdAt: string;
  orderCount: number;
  emailOrderUpdates: boolean;
};