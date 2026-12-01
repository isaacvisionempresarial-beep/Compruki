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
