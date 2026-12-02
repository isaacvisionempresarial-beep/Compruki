export const LOOKUP_PHONE_RULE = { limit: 8, windowMs: 10 * 60 * 1000 };
export const LOOKUP_IP_RULE = { limit: 40, windowMs: 10 * 60 * 1000 };
export const CHECKOUT_TRY_RULE = { limit: 40, windowMs: 10 * 60 * 1000 };
export const CHECKOUT_CREATE_RULE = { limit: 30, windowMs: 60 * 60 * 1000 };
export const CUSTOMER_WRITE_RULE = { limit: 20, windowMs: 10 * 60 * 1000 };
/** Preguntas públicas: más estricto (antes disparaban OpenAI; ahora solo bandeja). */
export const PRODUCT_QUESTION_RULE = { limit: 6, windowMs: 10 * 60 * 1000 };
export const AUTH_IP_RULE = { limit: 12, windowMs: 15 * 60 * 1000 };
export const AUTH_EMAIL_RULE = { limit: 8, windowMs: 15 * 60 * 1000 };
export { LOOKUP_BURST_ERROR, CHECKOUT_BURST_ERROR, CUSTOMER_BURST_ERROR, PRODUCT_QUESTION_BURST_ERROR, AUTH_BURST_ERROR } from "@/lib/public-limits-errors";
