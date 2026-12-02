export const urgencyRow = (partial: Partial<{ dueAt: string | null; priority: string; createdAt: string }>) => ({
  dueAt: partial.dueAt ?? null,
  priority: partial.priority ?? "normal",
  createdAt: partial.createdAt ?? "2026-11-01T00:00:00.000Z", });
