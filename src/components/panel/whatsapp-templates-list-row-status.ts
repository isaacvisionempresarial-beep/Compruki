export function templateStatusClassName(status: string) {
  return status === "APPROVED"
    ? "text-success"
    : status === "REJECTED" || status === "DISABLED"
      ? "text-danger"
      : "text-warning";
}
