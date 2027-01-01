export function serverLead(data: FormData, id: string, category: string, count: number, locale: "cs" | "en" | "de" = "cs") {
  const secret = process.env.GA4_API_SECRET;
  const tag = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (process.env.NEXT_PUBLIC_SERVER_LEADS !== "1" || !secret || !tag || data.get("measurementState") !== "loaded") return;
  const client = String(data.get("gaClient"));
  const session = String(data.get("gaSession"));
  if (!/^\d{1,20}\.\d{1,15}$/.test(client) || !/^[1-9]\d{0,12}$/.test(session)) return;
  const query = new URLSearchParams({ measurement_id: tag, api_secret: secret });
  const body = JSON.stringify({
    client_id: client, consent: { ad_user_data: "DENIED", ad_personalization: "DENIED" },
    events: [{ name: "generate_lead", params: {
      session_id: Number(session), engagement_time_msec: 1, lead_id: id, form_id: "poptavkovy-formular",
      page_location: "https://www.naturchem.cz/" + (locale === "cs" ? "" : locale + "/") + "kontakt/",
      ...(data.get("inquiryOrigin") === "pruvodce" ? { inquiry_origin: "pruvodce" } : {}),
      inquiry_category: category, service_count: count
    } }]
  });
  return async () => {
    try {
      const result = await fetch("https://region1.google-analytics.com/mp/collect?" + query, {
        method: "POST", headers: { "Content-Type": "application/json" }, body,
        signal: AbortSignal.timeout(4000), redirect: "error"
      });
      if (!result.ok) console.warn("[LEAD_MP_FAILED]", id, result.status);
    } catch { console.warn("[LEAD_MP_FAILED]", id); }
  };
}
