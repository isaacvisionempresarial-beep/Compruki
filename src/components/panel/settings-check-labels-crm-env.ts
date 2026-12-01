import type { SettingsCheckLabel } from "@/components/panel/settings-check-labels-types";

export const SETTINGS_CHECK_LABELS_CRM_ENV: SettingsCheckLabel[] = [
  {
    key: "whatsappMetaEnv",
    label: "META_WA_* (Railway)",
    hint: "Token, Phone Number ID, verify token y app secret. Panel: /panel/whatsapp.",
  },
  {
    key: "cronSecret",
    label: "CRON_SECRET (retoma bot)",
    hint: "En producción solo CRON_SECRET + Bearer. Guía: docs/OPS_PILOTO.md. Cron cada 10–15 min → /api/cron/whatsapp-bot.",
  },
];
