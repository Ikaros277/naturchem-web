import { createHmac, timingSafeEqual } from "node:crypto";

function sign(value: string, key: string) {
  return createHmac("sha256", key).update("naturchem-source-v1:" + value).digest("base64url");
}

export function sourceTicket(id: string, key: string) {
  const value = id + "." + (Date.now() + 1800000);
  return value + "." + sign(value, key);
}

export function verifyTicket(ticket: string, key: string) {
  if (!/^[a-f0-9-]{36}\.\d{13}\.[A-Za-z0-9_-]{43}$/.test(ticket)) return;
  const [id, expires, signature] = ticket.split(".");
  if (Number(expires) < Date.now()) return;
  if (timingSafeEqual(Buffer.from(signature), Buffer.from(sign(id + "." + expires, key)))) return id;
}
