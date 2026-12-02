const BASE = "id, product_sku, channel, title, body, cta, source, review_status"; const REVIEWED = `${BASE}, reviewed_by, reviewed_at`; /** Del esquema más nuevo al más antiguo (columnas opcionales según migraciones aplicadas). */
export const DRAFT_COLUMN_SETS = [`${REVIEWED}, author_name, created_at`, `${REVIEWED}, created_at`, `${BASE}, created_at`];
