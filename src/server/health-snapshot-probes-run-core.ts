import { probeCustomerProfilesTable } from "@/server/customer-auth";
import { probeFollowupsTable } from "@/server/followups";
import { probeProductQuestionsTable } from "@/server/product-questions";
import { probeWhatsAppTables } from "@/server/whatsapp/connection";
import { probeInboxTables } from "@/server/whatsapp-inbox";

export async function probeCoreTables() {
  const [productQuestions, followupTasks, customerProfiles, whatsappTables, whatsappInbox] = await Promise.all([probeProductQuestionsTable(), probeFollowupsTable(), probeCustomerProfilesTable(), probeWhatsAppTables(), probeInboxTables()]);
  return { productQuestions, followupTasks, customerProfiles, whatsappTables, whatsappInbox };
}
