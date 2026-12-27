import { isValidContactService, type ContactServiceOption } from "./contact-services";
import { resolveInquiryCategory } from "./contact-inquiry";

export type GuideDraft = { services: ContactServiceOption[]; message: string };
const key = "naturchem:guide-request";
let memory: string | undefined;

// Transfer only the selected, predefined text on an explicit trip to the form.
// No answers in URLs, analytics, permanent storage or server-side profiles.
export function leaveGuide(draft: GuideDraft) {
  memory = JSON.stringify({ ...draft, created: Date.now() });
  try {
    window.sessionStorage.setItem(key, memory);
    memory = undefined;
    return true;
  } catch {
    return false;
  }
}

// Use a document boundary so Back can warn about unsent edits. With session
// storage disabled, Next must stay in this document to pass the guide summary.
export function openGuideInquiry(event: { preventDefault(): void }, href: string, draft: GuideDraft) {
  if (!leaveGuide(draft)) return;
  event.preventDefault();
  window.location.assign(href);
}

export function takeGuideDraft(search: string) {
  const params = new URLSearchParams(search);
  if (params.get("from") !== "pruvodce") return;
  let raw = memory;
  memory = undefined;
  try {
    raw ??= window.sessionStorage.getItem(key) ?? undefined;
    window.sessionStorage.removeItem(key);
  } catch { /* storage disabled */ }
  if (!raw) return;
  try {
    const { message, services, created } = JSON.parse(raw);
    if (!Number.isFinite(created) || created > Date.now() || Date.now() - created > 120000 ||
      typeof message !== "string" || !message.trim() || message.length > 4000 ||
      !Array.isArray(services) || !services.length || !services.every(isValidContactService) ||
      services[0] !== params.get("service")) return;
    return {
      initialServices: services,
      initialMessage: message,
      initialCategory: resolveInquiryCategory(services),
      fromGuide: true
    };
  } catch { return; }
}
