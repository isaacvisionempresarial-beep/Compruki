export function missingIdentityColumns(message: string) {
  return (
    message.includes("public_tagline") ||
    message.includes("public_whatsapp") ||
    ((message.includes("schema cache") || message.includes("does not exist") || message.includes("column")) &&
      (message.includes("tagline") || message.includes("whatsapp")))
  );
}
