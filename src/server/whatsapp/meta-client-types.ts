export type MetaJson = {
  error?: {
    message?: string;
    type?: string;
    code?: number;
    error_subcode?: number;
    error_user_title?: string;
    error_user_msg?: string;
    fbtrace_id?: string;
  };
  success?: boolean;
  id?: string;
  url?: string;
  mime_type?: string;
  display_phone_number?: string;
  verified_name?: string;
  quality_rating?: string;
  messages?: Array<{ id?: string }>;
  data?:
    | Array<{
        id?: string;
        name?: string;
        language?: string;
        status?: string;
        category?: string;
        rejected_reason?: string;
        components?: Array<{ type?: string; text?: string }>;
        object?: string;
        callback_url?: string;
        app_id?: string;
        is_valid?: boolean;
      }>
    | { app_id?: string; is_valid?: boolean };
  whatsapp_business_account?: { id?: string; name?: string };
};

export type WhatsAppTemplateInfo = {
  id: string;
  name: string;
  language: string;
  status: string;
  category: string;
  body: string;
  rejectedReason: string;
};

export class MetaApiError extends Error {
  status: number;
  metaCode: number | null;
  constructor(status: number, message: string, metaCode: number | null = null) {
    super(message);
    this.name = "MetaApiError";
    this.status = status;
    this.metaCode = metaCode;
  }
}