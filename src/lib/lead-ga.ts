import { readCookieConsent } from "@/lib/cookie-consent";

export async function attachSession(data: FormData) {
  const tag = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (process.env.NEXT_PUBLIC_SERVER_LEADS !== "1" || !tag || !readCookieConsent()?.statistics) return;
  try {
    const get = (field: string) => new Promise<string>(resolve => {
      window.gtag?.("get", tag, field, (value: unknown) => resolve(String(value)));
    });
    const ids = await Promise.race([
      Promise.all([get("client_id"), get("session_id")]),
      new Promise<undefined>(resolve => setTimeout(resolve, 200))
    ]);
    const consent = readCookieConsent();
    if (!ids || !consent?.statistics || !consent.updatedAt) return;
    data.set("gaClient", ids[0]);
    data.set("gaSession", ids[1]);
  } catch { /* Optional analytics must not block submission. */ }
}
