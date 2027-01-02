/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const createLoader = require("./lib/load-typescript.js");
const root = path.resolve(__dirname, "..");
const load = createLoader();
const { getAttachmentError } = load(path.join(root, "src/lib/attachment-validation.ts"));
const limit = 4 * 1024 * 1024;
const pdf = { name: "podklady.pdf", type: "application/pdf", size: limit };
assert.equal(getAttachmentError([pdf]), null);
assert.equal(getAttachmentError([{ ...pdf, size: limit + 1 }]), "attachmentsTooLarge");
assert.equal(getAttachmentError([pdf, { ...pdf, size: 1 }]), "attachmentsTooLarge");
assert.equal(getAttachmentError(Array(6).fill({ ...pdf, size: 1 })), "tooManyAttachments");
assert.equal(getAttachmentError([{ ...pdf, name: "program.exe" }]), "invalidAttachment");
assert.equal(getAttachmentError([{ ...pdf, type: "text/html" }]), "invalidAttachment");
assert.equal(getAttachmentError([{ ...pdf, type: "" }]), null);
assert.equal(getAttachmentError([{ ...pdf, type: "application/octet-stream" }]), null);
assert.equal(getAttachmentError([]), null);
assert.equal(getAttachmentError([{ name: "", size: 0, type: "" }]), null);
assert.equal(getAttachmentError([{ ...pdf, size: 0 }]), "emptyAttachment");

const nativeFetch = global.fetch;
const NativeFormData = global.FormData;
const originalError = console.error;
const originalInfo = console.info;
const originalWarn = console.warn;
const envNames = [
  "RESEND_API_KEY",
  "CONTACT_FROM_EMAIL",
  "CONTACT_TO_EMAILS",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY"
];
const originalEnv = Object.fromEntries(envNames.map((key) => [key, process.env[key]]));

function data(overrides = {}) {
  const form = new NativeFormData();
  for (const [key, value] of Object.entries({ name: "Test Company", email: "test@example.invalid", phone: "", message: "Synthetic test only", consent: "on", inquiryCategory: "studie", ...overrides })) {
    form.set(key, value);
  }
  form.append("services", "IPPC a integrovaná povolení");
  return form;
}

function api({ send, allowed = true, scheduleThrows = false } = {}) {
  const emails = [];
  const afterResponse = [];
  const mocked = createLoader({
    resend: { Resend: class { emails = { send: async (payload) => {
      emails.push(payload);
      return send ? send(payload, emails.length) : { data: { id: "test-mail-id" }, error: null };
    } }; } },
    "next/server": { NextResponse: Response, after: (fn) => {
      if (scheduleThrows) throw new Error("Synthetic scheduling failure");
      afterResponse.push(fn);
    } },
    "@/lib/rate-limit": { checkRateLimit: () => ({ allowed, retryAfterSec: 60 }), getClientIp: () => "test" }
  });
  const { POST } = mocked(path.join(root, "src/app/api/contact/route.ts"));
  return { emails, afterResponse, submit: (form, locale = "cs") => POST(new Request("https://example.invalid/api/contact/", { method: "POST", body: form, headers: { "accept-language": locale } })) };
}

function client(formData, response) {
  const events = [], requests = [], states = [], focus = [];
  const values = [];
  const supplements = { open: false };
  let stateIndex = 0;
  const mocked = createLoader({
    react: { useState: (initial) => {
      const id = stateIndex++;
      if (!(id in values)) values[id] = initial;
      return [values[id], (value) => {
        values[id] = typeof value === "function" ? value(values[id]) : value;
        states.push({ id, value: values[id] });
      }];
    }, useRef: (value) => ({ current: value }) },
    "@/lib/i18n/locale-context": { useLocale: () => "cs", useTranslations: (ns) => require("../messages/cs.json")[ns] },
    "@/lib/i18n/locale-link": { LocaleLink: () => null },
    "@/lib/gtag": { leadMeasurementState: () => "loaded", sendGtagEvent: (name, params) => events.push({ name, params }) }
  });
  const { ContactForm } = mocked(path.join(root, "src/components/ContactForm.tsx"));
  let tree = ContactForm({ serviceChoices: [] });
  assert.equal(tree.props.method, "post", "Missing JavaScript must never put inquiry details in the URL");
  assert.equal(tree.props.action, "/api/contact/");
  assert.equal(tree.props.encType, "multipart/form-data");
  const form = { fixtureData: formData, reset: () => {}, querySelector: (selector) => selector === ".contact-form-supplements" ? supplements : { focus: () => focus.push(selector) } };
  global.FormData = class { constructor(value) { return value.fixtureData; } };
  global.fetch = async (...args) => { requests.push(args); return response ? await response() : Response.json({ ok: true, leadId: "test-lead-id", message: "OK" }); };
  return { events, requests, states, focus, supplements, form,
    render: (props = {}) => { stateIndex = 0; tree = ContactForm({ serviceChoices: [], ...props }); return tree; },
    submit: () => tree.props.onSubmit({ preventDefault() {}, currentTarget: form }) };
}

function descendants(node) {
  if (!node || typeof node !== "object") return [];
  if (Array.isArray(node)) return node.flatMap(descendants);
  return [node, ...descendants(node.props?.children)];
}

async function main() {
  // The complete test is isolated from email providers, analytics and other networks.
  global.fetch = async () => { throw new Error("Network access is forbidden in this test"); };
  console.error = () => {};
  console.info = () => {};
  console.warn = () => {};
  process.env.RESEND_API_KEY = "test-only-not-a-real-key";
  process.env.CONTACT_FROM_EMAIL = "forms@example.invalid";
  process.env.CONTACT_TO_EMAILS = "office@example.invalid";
  const { contactSource } = load(path.join(root, "src/lib/lead-sources.ts"));
  assert.equal(contactSource("https://example.invalid/", "https://gemini.google.com/foo"), "gemini");
  for (const [host, source] of Object.entries({
    "claude.ai": "claude", "grok.com": "grok", "gemini.google.com": "gemini",
    "copilot.microsoft.com": "copilot", "www.perplexity.ai": "perplexity", "chat.deepseek.com": "deepseek",
    "chat.mistral.ai": "mistral", "chatgpt.com": "chatgpt", "x.com": "unknown", "notgrok.com": "unknown",
    "claude.ai.invalid": "unknown", "bing.com": "bing"
  })) assert.equal(contactSource("https://example.invalid/", "https://" + host + "/private"), source);
  assert.equal(contactSource("https://example.invalid/?utm_source=claude.ai", ""), "claude");
  assert.equal(contactSource("https://example.invalid/?utm_source=private", "https://fakegoogle.com/"), "unknown");
  const { verifyTicket, sourceTicket } = load(path.join(root, "src/lib/lead-ticket.ts"));
  const id = "00000000-0000-4000-8000-000000000000";
  const ticket = sourceTicket(id, "fixture");
  assert.equal(verifyTicket(ticket, "fixture"), id);
  assert.equal(verifyTicket(ticket, "other"), undefined);
  const calls = [];
  const sourceApi = createLoader({
    resend: { Resend: class { emails = { send: async (...args) => { calls.push(args); return { data: { id: "fixture" } }; } }; } }
  })(path.join(root, "src/app/api/inquiry-source/route.ts"));
  const postAnswer = (answer, proof) => {
    const body = JSON.stringify({ answer, ticket: proof });
    return sourceApi.POST(new Request("https://example.invalid/api/inquiry-source/", {
      method: "POST", body, headers: { "Content-Type": "application/json", "Content-Length": String(body.length) }
    }));
  };
  const signed = sourceTicket(id, process.env.RESEND_API_KEY);
  assert.equal((await postAnswer("google", ticket)).status, 400);
  assert.equal((await postAnswer("arbitrary", signed)).status, 400);
  assert.equal((await postAnswer("chatgpt", signed)).status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0].text, "NCANSWER1 " + id + " chatgpt");
  assert.equal(calls[0][1].idempotencyKey, "inquiry-source-" + id);
  const server = load(path.join(root, "src/lib/server-lead.ts"));
  const fixtureData = data({ measurementState: "inactive", gaClient: "123.456", gaSession: "1000" });
  const saved = process.env;
  try {
    process.env = { ...saved, NEXT_PUBLIC_SERVER_LEADS: "1", NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-FIXTURE", GA4_API_SECRET: "fixture" };
    assert.equal(server.serverLead(fixtureData, id, "studie", 1), undefined);
    fixtureData.set("measurementState", "loaded");
    const blocked = global.fetch;
    const sent = [];
    global.fetch = async (_, options) => { sent.push(options.body); return Response.json({}); };
    await server.serverLead(fixtureData, id, "studie", 1)();
    await server.serverLead(fixtureData, id, "studie", 1, "de")();
    global.fetch = blocked;
    assert.equal(JSON.parse(sent[0]).events[0].params.page_location, "https://www.naturchem.cz/kontakt/");
    assert.equal(JSON.parse(sent[1]).events[0].params.page_location, "https://www.naturchem.cz/de/kontakt/");
    assert.equal(JSON.parse(sent[0]).events[0].params.lead_id, id);
    assert.ok(!sent[0].includes("example.invalid"));
  } finally { process.env = saved; }
  delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  delete process.env.TURNSTILE_SECRET_KEY;

  for (const locale of ["cs", "en", "de"]) {
    const fixture = api();
    const submission = data();
    submission.set("measurementState", locale === "cs" ? "loaded" : "untrusted-input");
    const result = await fixture.submit(submission, locale);
    assert.ok(fixture.emails[0].text.includes("GA4 před odesláním: " + (locale === "cs" ? "skript načten" : "nezjištěno")));
    assert.ok(!fixture.emails[0].text.includes("untrusted-input"));
    assert.equal(result.status, 200);
    const body = await result.json();
    assert.equal(body.message, require(path.join(root, "messages", locale + ".json")).contactForm.successMessage, "API success and client copy must share the verified 24-hour reaction promise");
    assert.ok(body.sourceTicket.startsWith(body.leadId + "."));
    assert.equal(body.serverScheduled, false);
    assert.ok(fixture.emails[0].text.startsWith("NCLEAD1 " + body.leadId));
    assert.match(body.leadId, /^[\da-f-]{36}$/);
    assert.ok(fixture.emails[0].text.includes(`ID poptávky: ${body.leadId}`));
    assert.ok(fixture.emails[0].subject.includes(body.leadId.slice(0, 8)));
    assert.ok(fixture.emails[0].text.includes("IPPC a integrovaná povolení"));
    assert.equal(fixture.emails.length, 1);
    assert.equal(
      fixture.afterResponse.length,
      0,
      "Unprotected submissions must not turn the form into an autoresponder"
    );
  }

  process.env.CONTACT_TO_EMAILS = "office@example.invalid,backup@example.invalid,OFFICE@example.invalid";
  const independentRecipients = api({
    send: (_, count) =>
      count === 1
        ? { data: null, error: { name: "synthetic-primary-failure" } }
        : { data: { id: "accepted-backup-id" }, error: null }
  });
  const independentResult = await independentRecipients.submit(data());
  assert.equal(independentResult.status, 200);
  assert.ok((await independentResult.json()).leadId);
  assert.equal(independentRecipients.emails.length, 2, "Each unique internal recipient gets an independent request");
  assert.deepEqual(
    independentRecipients.emails.map((message) => message.to),
    ["office@example.invalid", "backup@example.invalid"]
  );
  process.env.CONTACT_TO_EMAILS = "office@example.invalid";

  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "test-site-key";
  delete process.env.TURNSTILE_SECRET_KEY;
  const incompleteTurnstile = api();
  assert.equal((await incompleteTurnstile.submit(data())).status, 500);
  assert.equal(incompleteTurnstile.emails.length, 0);

  process.env.TURNSTILE_SECRET_KEY = "test-secret-key";
  const missingTurnstile = api();
  assert.equal((await missingTurnstile.submit(data())).status, 400);
  assert.equal(missingTurnstile.emails.length, 0);

  global.fetch = async (url, options) => {
    assert.equal(String(url), "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(options.method, "POST");
    assert.equal(String(options.body.get("secret")), "test-secret-key");
    assert.equal(String(options.body.get("response")), "valid-test-token");
    return Response.json({ success: true, action: "contact", hostname: "example.invalid" });
  };
  const protectedTurnstile = api();
  const protectedResult = await protectedTurnstile.submit(
    data({ "cf-turnstile-response": "valid-test-token" })
  );
  assert.equal(protectedResult.status, 200);
  const protectedBody = await protectedResult.json();
  assert.equal(protectedTurnstile.emails.length, 1);
  assert.equal(protectedTurnstile.afterResponse.length, 1);
  await protectedTurnstile.afterResponse[0]();
  assert.equal(protectedTurnstile.emails.length, 2);
  assert.ok(protectedTurnstile.emails[1].text.includes(protectedBody.leadId));
  assert.doesNotMatch(protectedTurnstile.emails[1].text, /GA4/);
  assert.ok(protectedTurnstile.emails[1].text.includes("do 24 hodin"), "Confirmation email describes reaction, not a completed quotation");

  for (const locale of ["cs", "en", "de"]) {
    const sample = api();
    const form = data({ inquiryCategory: "mereni", "cf-turnstile-response": "valid-test-token" });
    form.set("services", "Měření vibrací");
    const name = "prehled-smeny-vibrace" + (locale === "cs" ? "" : "-" + locale) + ".xlsx";
    const bytes = require("node:fs").readFileSync(path.join(root, "public/dokumenty/podklady-mereni", name));
    form.append("attachments", new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), name);
    assert.equal((await sample.submit(form, locale)).status, 200);
    assert.equal(sample.emails.length, 1);
    assert.deepEqual(sample.emails[0].attachments, [{ filename: name, content: bytes }]);
    await sample.afterResponse[0]();
    assert.equal(sample.emails[1].attachments, undefined, "Do not forward shift details as a confirmation attachment");
    const label = {cs: "Měření vibrací", en: "Vibration measurement", de: "Vibrationsmessung"}[locale];
    assert.ok(sample.emails[1].text.includes(label));
    if (locale !== "cs") assert.ok(!sample.emails[1].text.includes("Měření vibrací"));
  }

  // The actual fields take precedence over a stale hidden category, also without JS.
  for (const [locale, localized] of [
    ["cs", "Měření vibrací, Hlukové studie"],
    ["en", "Vibration measurement, Noise studies"],
    ["de-AT", "Vibrationsmessung, Schallgutachten"]
  ]) {
    const mixed = api();
    const form = data({ inquiryCategory: "nevim", "cf-turnstile-response": "valid-test-token" });
    form.set("services", "Měření vibrací");
    form.append("services", "Hlukové studie");
    form.append("services", "Měření vibrací");
    form.append("services", "ignore-unlisted");
    assert.equal((await mixed.submit(form, locale)).status, 200);
    assert.match(mixed.emails[0].text, /Čeho se poptávka týká: Služby z více oblastí/);
    assert.match(mixed.emails[0].text, /Upřesnění typu služby: Měření vibrací, Hlukové studie\n/);
    await mixed.afterResponse[0]();
    assert.ok(mixed.emails[1].text.includes(localized));
    if (locale !== "cs") assert.doesNotMatch(mixed.emails[1].text, /Měření vibrací|Hlukové studie/);
    assert.doesNotMatch(JSON.stringify(mixed.emails), /ignore-unlisted|Ještě nevím/);
  }

  const austrianRequest = api();
  const enquiry = data({
    phone: "+43 000 0000000",
    message: "Lärmgutachten für ein Werk in Südböhmen",
    "cf-turnstile-response": "valid-test-token"
  });
  enquiry.append("attachments", new Blob(["fixture"], { type: "application/pdf" }), "projekt.pdf");
  const accepted = await austrianRequest.submit(enquiry, "de-AT");
  assert.equal(accepted.status, 200);
  assert.match(austrianRequest.emails[0].text, /Lärmgutachten für ein Werk in Südböhmen/);
  assert.match(austrianRequest.emails[0].text, /\+43/);
  assert.equal(austrianRequest.emails[0].attachments[0].filename, "projekt.pdf");
  await austrianRequest.afterResponse[0]();
  assert.match(austrianRequest.emails[1].text, /per E-Mail/);
  assert.doesNotMatch(austrianRequest.emails[1].text, /Telefon|Anruf/);

  global.fetch = async () =>
    Response.json({ success: true, action: "different-form", hostname: "example.invalid" });
  const wrongTurnstileAction = api();
  assert.equal(
    (await wrongTurnstileAction.submit(data({ "cf-turnstile-response": "wrong-action-token" }))).status,
    400
  );
  assert.equal(wrongTurnstileAction.emails.length, 0);

  global.fetch = async () =>
    Response.json({ success: true, action: "contact", hostname: "attacker.invalid" });
  const wrongTurnstileHostname = api();
  assert.equal(
    (await wrongTurnstileHostname.submit(data({ "cf-turnstile-response": "wrong-host-token" }))).status,
    400
  );
  assert.equal(wrongTurnstileHostname.emails.length, 0);

  global.fetch = async () =>
    Response.json({ success: false, "error-codes": ["invalid-input-response"] });
  const invalidTurnstile = api();
  assert.equal(
    (await invalidTurnstile.submit(data({ "cf-turnstile-response": "invalid-test-token" }))).status,
    400
  );
  assert.equal(invalidTurnstile.emails.length, 0);

  global.fetch = async () =>
    Response.json({ success: true, action: "contact", hostname: "example.invalid" });
  for (const send of [
    (_, count) => count === 2
      ? { data: null, error: { name: "synthetic" } }
      : { data: { id: "accepted-primary-id" }, error: null },
    (_, count) => { if (count === 2) throw new Error("Synthetic confirmation failure"); return { data: { id: "accepted-primary-id" }, error: null }; }
  ]) {
    const fixture = api({ send });
    const result = await fixture.submit(data({ "cf-turnstile-response": "valid-test-token" }));
    assert.equal(result.status, 200);
    assert.ok((await result.json()).leadId);
    await fixture.afterResponse[0](); // No uncaught exception; accepted inquiry is preserved.
  }
  const scheduling = api({ scheduleThrows: true });
  assert.equal(
    (await scheduling.submit(data({ "cf-turnstile-response": "valid-test-token" }))).status,
    200
  );
  delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  delete process.env.TURNSTILE_SECRET_KEY;
  global.fetch = async () => { throw new Error("Network access is forbidden in this test"); };
  for (const send of [
    () => ({ data: null, error: { name: "synthetic" } }),
    () => ({ data: null, error: null }),
    () => { throw new Error("Synthetic internal send failure"); }
  ]) {
    const fixture = api({ send });
    const result = await fixture.submit(data());
    assert.ok(result.status >= 500);
    assert.equal((await result.json()).leadId, undefined);
    assert.equal(fixture.afterResponse.length, 0);
  }
  const phoneOnly = api();
  assert.equal((await phoneOnly.submit(data({ email: "", phone: "123456789" }))).status, 200);
  assert.equal(phoneOnly.afterResponse.length, 0);
  const invalid = api();
  assert.equal((await invalid.submit(data({ name: "" }))).status, 400);
  assert.equal(invalid.emails.length, 0);
  const spam = api();
  assert.equal((await (await spam.submit(data({ website: "bot" }))).json()).leadId, undefined);
  assert.equal(spam.emails.length, 0);
  assert.equal((await api({ allowed: false }).submit(data())).status, 429);
  const large = data();
  large.append("attachments", new File([new Uint8Array(limit + 1)], "podklady.pdf", { type: "application/pdf" }));
  const invalidUpload = api();
  assert.equal((await invalidUpload.submit(large)).status, 400);
  assert.equal(invalidUpload.emails.length, 0);

  const blockedUpload = client(large);
  await blockedUpload.submit();
  assert.equal(blockedUpload.requests.length, 0, "Oversize upload never reaches the network");
  assert.deepEqual(blockedUpload.focus, ["#contact-attachments-input"]);
  assert.ok(blockedUpload.states.some((s) => typeof s.value === "string" && s.value.includes("4 MB")));
  assert.equal(blockedUpload.supplements.open, true, "Open optional documents before focusing their validation error");
  const replace = descendants(blockedUpload.render()).find(node => node.props?.className === "contact-replace-files");
  assert.equal(replace.props.type, "button");
  const fileInput = { value: "podklady.pdf" };
  const draft = { value: "Prosím o nabídku.", focus() { this.focused = true; }, setSelectionRange(start, end) { this.range = [start, end]; } };
  replace.props.onClick({ currentTarget: { form: { querySelector: selector =>
    ({ "#contact-attachments-input": fileInput, "textarea[name=message]": draft })[selector] } } });
  assert.equal(fileInput.value, "");
  assert.equal(draft.value, "Prosím o nabídku.");
  assert.equal(draft.focused, true);
  assert.deepEqual(draft.range, [draft.value.length, draft.value.length]);

  // The static contact page renders first, then receives the URL/guide defaults.
  // Changing the selection must not restore a category that the visitor removed.
  for (const [service, extra] of [
    ["Měření vibrací", "Měření hluku a akustika"], ["Měření hluku a akustika", "Měření vibrací"],
    ["Hlukové studie", "Rozptylové studie"], ["Rozptylové studie", "Hlukové studie"],
    ["Měření emisí", "Provozní řády"], ["Provozní řády", "Měření emisí"],
    ["Kolaudační měření", "Měření osvětlení"], ["Měření nové haly", "Měření pracovního prostředí"]
  ]) {
    const ui = client(data());
    const inputs = () => descendants(ui.render({ initialServices: [service] }));
    const selected = () => inputs().filter(n => n.props?.name === "services" && n.props.checked).map(n => n.props.value);
    const toggle = () => inputs().find(n => n.props?.className === "contact-add-service").props;
    assert.deepEqual(selected(), [service]);
    assert.equal(toggle().type, "button");
    toggle().onClick();
    assert.deepEqual(selected(), [service, extra]);
    toggle().onClick();
    assert.deepEqual(selected(), [service]);
    assert.equal(ui.requests.length + ui.events.length, 0, "Changing services is not a lead");
  }
  const delayed = client(data());
  const defaults = {
    initialCategory: "mereni",
    initialServices: ["Měření vibrací", "Měření hluku a akustika"],
    initialMessage: "Offline fixture"
  };
  const fields = () => descendants(delayed.render(defaults));
  const category = () => fields().find(n => n.props?.name === "inquiryCategory").props.value;
  const checked = () => fields().filter(n => n.props?.name === "services" && n.props.checked);
  assert.deepEqual(checked().map(n => n.props.value), defaults.initialServices);
  for (const service of defaults.initialServices) {
    assert.equal(category(), "mereni");
    checked().find(n => n.props.value === service).props.onChange({ target: { checked: false } });
  }
  assert.equal(checked().length, 0);
  assert.equal(category(), "nevim");
  assert.equal(descendants(client(data()).render({ initialCategory: "studie" }))
    .find(n => n.props?.name === "inquiryCategory").props.value, "studie", "Keep a standalone category");
  assert.ok(!descendants(blockedUpload.render()).some(node => node.props?.id === "contact-attachments-error"));
  assert.equal(blockedUpload.requests.length, 0);
  assert.equal(descendants(blockedUpload.render()).find(node => node.props?.className === "contact-form-details contact-form-supplements").props.open, undefined, "React must not close the native disclosure again when a corrected attachment clears the error");
  const noContact = client(data({ email: "", phone: "" }));
  await noContact.submit();
  assert.equal(noContact.requests.length, 0);
  assert.deepEqual(noContact.focus, ["#contact-email-input"]);
  const errorTree = descendants(noContact.render());
  const contactHint = errorTree.find(node => node.props?.id === "contact-channel-hint");
  assert.equal(contactHint.props.role, "alert");
  assert.equal(contactHint.props.children, require("../messages/cs.json").contactForm.contactRequired);
  assert.equal(errorTree.find(node => node.props?.name === "email").props["aria-invalid"], true);
  errorTree.find(node => node.props?.name === "phone").props.onChange({ currentTarget: { value: "123456789" } });
  assert.equal(descendants(noContact.render()).find(node => node.props?.id === "contact-channel-hint").props.role, undefined, "A supplied contact clears the inline error");
  const compactTree = descendants(client(data()).render());
  const optional = compactTree.find(node => node.props?.className === "contact-form-details contact-form-supplements");
  assert.equal(optional.props.open, undefined, "Optional fields start collapsed, not removed");
  const optionalNames = descendants(optional).map(node => node.props?.name).filter(Boolean);
  assert.deepEqual(optionalNames, ["attachments", "location", "deadline"]);
  const upload = client(data());
  const file = (name) => new File(["sample"], name, { type: "application/pdf" });
  const drop = (...files) => {
    let prevented = false;
    const event = { preventDefault() { prevented = true; }, currentTarget: upload.form,
      dataTransfer: { types: ["Files"], files } };
    upload.render().props.onDragOver(event);
    assert.equal(event.dataTransfer.dropEffect, "copy");
    assert.equal(upload.render().props["data-file-drag"], true);
    prevented = false;
    upload.render().props.onDrop(event);
    assert.equal(prevented, true);
    assert.equal(upload.render().props["data-file-drag"], undefined);
  };
  const nodes = () => descendants(upload.render());
  const remove = (name) => nodes().find(node => node.props?.["aria-label"]?.endsWith(": " + name))
    .props.onClick({ currentTarget: { form: upload.form } });
  upload.render().props.onDrop({ dataTransfer: { types: ["text/plain"] } });
  assert.equal(upload.supplements.open, false, "Dragged text still belongs to the message field");
  drop(file("vyzva.pdf"), file("plan.pdf"));
  assert.equal(upload.supplements.open, true);
  const picker = { files: [file("protokol.pdf")], value: "protokol.pdf" };
  nodes().find(node => node.props?.name === "attachments").props.onChange({ currentTarget: picker });
  assert.equal(picker.value, "");
  drop(file("chyba.exe"));
  await upload.submit();
  assert.equal(upload.requests.length, 0);
  assert.ok(nodes().some(node => node.props?.id === "contact-attachments-error"));
  remove("chyba.exe");
  remove("plan.pdf");
  assert.ok(!nodes().some(node => node.props?.id === "contact-attachments-error"));
  assert.equal(upload.requests.length, 0, "Adding and removing files is local");
  upload.render().props.onPaste({ clipboardData: { files: [] } });
  let intercepted = false;
  upload.render().props.onPaste({ currentTarget: upload.form,
    clipboardData: { files: [new File(["image"], "snimek.png", { type: "image/png" })] },
    preventDefault() { intercepted = true; } });
  assert.equal(intercepted, true);
  assert.equal(upload.requests.length, 0);
  upload.render();
  await upload.submit();
  assert.equal(upload.requests.length, 1);
  const sent = upload.requests[0][1].body;
  assert.deepEqual(sent.getAll("attachments").map(f => f.name), ["vyzva.pdf", "protokol.pdf", "snimek.png"]);
  assert.equal(sent.get("message"), "Synthetic test only");
  assert.ok(!JSON.stringify(upload.events).includes(".pdf"));
  const empty = data();
  empty.append("attachments", new File([], "prazdny.pdf"));
  assert.equal((await api().submit(empty)).status, 400);
  assert.ok(compactTree.findIndex(node => node.props?.name === "message") < compactTree.indexOf(optional), "No optional section interrupts the essential name/contact/message fields");
  let finish;
  const scheduled = client(data(), async () => Response.json({ ok: true, leadId: "test-id", serverScheduled: true }));
  await scheduled.submit();
  assert.equal(scheduled.events.length, 0);
  const duplicate = client(data(), () => new Promise((resolve) => { finish = resolve; }));
  const first = duplicate.submit();
  await duplicate.submit();
  assert.equal(duplicate.requests.length, 1, "Rapid double submission produces only one request");
  finish(Response.json({ ok: true, leadId: "accepted-test-id", message: "OK" }));
  await first;
  assert.equal(duplicate.events.length, 1);
  assert.equal(duplicate.events[0].params.lead_id, "accepted-test-id");
  for (const [choices, category, interest] of [
    [["Měření vibrací", "Hlukové studie"], "kombinace", "Měření vibrací | Hlukové studie"],
    [["Měření hluku a akustika", "Měření vibrací"], "mereni", "Měření vibrací | Měření hluku a akustika"],
    [["Měření vibrací"], "mereni", "Měření vibrací"],
    [[], "pristroj", "pristroj"]
  ]) {
    const form = data({ inquiryCategory: "pristroj" });
    form.delete("services");
    for (const choice of [...choices, ...choices, "not-a-public-service"]) form.append("services", choice);
    const fixture = client(form);
    fixture.render({ initialServices: ["Měření emisí"] });
    await fixture.submit();
    assert.equal(fixture.events.length, 1);
    const [{name, params}] = fixture.events;
    assert.equal(name, "generate_lead");
    assert.equal(params.service_interest, interest);
    assert.equal(params.inquiry_category, category);
    assert.equal(params.service_count, choices.length);
    assert.doesNotMatch(JSON.stringify(params), /not-a-public-service|Synthetic test|test@example/);
  }
  for (const form of [data({ website: "bot" }), data()]) {
    const fixture = client(form, () => Response.json({ ok: true, message: "OK" }));
    await fixture.submit();
    assert.equal(fixture.events.length, 0, "No successful lead without an accepted server lead ID");
  }
  const failed = client(data(), () => Response.json({ ok: false, message: "Synthetic failure" }, { status: 502 }));
  await failed.submit();
  assert.deepEqual(failed.events, [{name: "inquiry_error_delivery", params: {form_id: "poptavkovy-formular"}}]);
  const missing = client(data({email: "", phone: ""}));
  await missing.submit();
  assert.equal(missing.requests.length, 0);
  assert.deepEqual(missing.events, [{name: "inquiry_error_contact", params: {form_id: "poptavkovy-formular"}}]);
  console.log("PASS contact delivery: upload limits, double-submit guard, CS/EN/DE, Turnstile action and hostname validation, async confirmations, failure isolation, lead identity and spam exclusion");
}

main().catch((error) => { originalError(error); process.exitCode = 1; }).finally(() => {
  global.fetch = nativeFetch;
  global.FormData = NativeFormData;
  console.error = originalError;
  console.info = originalInfo;
  console.warn = originalWarn;
  for (const key of envNames) {
    if (originalEnv[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnv[key];
  }
});
