const schemaMissing = (message: string) => message.includes("schema cache") || message.includes("does not exist");

export function missingTable(message: string) {
  return schemaMissing(message) || message.includes("followup_tasks");
}

export function missingStageColumn(message: string) {
  return message.includes("stage") && (schemaMissing(message) || message.includes("column"));
}

export function missingCrmProColumn(message: string) {
  return /(assigned_to|due_at|priority)/i.test(message) && (schemaMissing(message) || message.includes("column"));
}
