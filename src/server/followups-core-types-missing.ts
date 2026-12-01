export function missingTable(message: string) {
  return (
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    message.includes("followup_tasks")
  );
}

export function missingStageColumn(message: string) {
  return (
    message.includes("stage") &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}

export function missingCrmProColumn(message: string) {
  return (
    /(assigned_to|due_at|priority)/i.test(message) &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"))
  );
}
