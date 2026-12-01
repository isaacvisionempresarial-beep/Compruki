import { revalidatePath } from "next/cache";

export function revalidateInboxCrm() {
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  revalidatePath("/panel");
}
