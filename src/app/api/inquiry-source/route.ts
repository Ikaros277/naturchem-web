import { Resend } from "resend";
import { company } from "@/lib/site";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { verifyTicket } from "@/lib/lead-ticket";
import { answers } from "@/lib/lead-sources";

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json") ||
      Number(request.headers.get("content-length") || Infinity) > 512) return fail(400);
  if (!checkRateLimit("source:" + getClientIp(request), 20, 3600000).allowed) return fail(429);
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return fail(503);
  const input = await request.json().catch(() => null);
  const id = typeof input?.ticket === "string" && verifyTicket(input.ticket, key);
  const answer = answers.find(value => value === input?.answer);
  if (!id || !answer) return fail(400);
  const to = process.env.CONTACT_TO_EMAILS?.split(/[,;]+/).map(s => s.trim()).find(s => s.includes("@")) || company.email;
  try {
    const result = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev", to,
      subject: "NATURCHEM zdroj [" + id.slice(0, 8) + "]",
      text: "NCANSWER1 " + id + " " + answer
    }, { idempotencyKey: "inquiry-source-" + id });
    if (result.data?.id) return Response.json({ ok: true });
  } catch { /* No personal details in logs. */ }
  return fail(502);
}
