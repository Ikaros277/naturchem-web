"use client";

import { InquirySource } from "@/components/InquirySource";
import { attachSession } from "@/lib/lead-ga";
import { contactSource } from "@/lib/lead-sources";
import { useRef, useState } from "react";

import { legalPaths } from "@/lib/legal";
import { readSubmittedInquiry, resolveInquiryCategory, type InquiryCategoryId } from "@/lib/contact-inquiry";
import type { ContactServiceOption } from "@/lib/contact-services";
import { leadMeasurementState, sendGtagEvent } from "@/lib/gtag";
import { serviceInterest } from "@/lib/service-interest";
import {
  includeInitialContactServiceChoices,
  type getPriorityContactServiceChoices
} from "@/lib/i18n/contact-inquiry-i18n";
import { useLocale, useTranslations } from "@/lib/i18n/locale-context";
import { LocaleLink } from "@/lib/i18n/locale-link";
import { company } from "@/lib/site";
import { getAttachmentError } from "@/lib/attachment-validation";
import { FORM_LIMITS } from "@/lib/form-validation-limits";
import { TurnstileField } from "@/components/TurnstileField";
import { DraftGuard } from "./DraftGuard";
import { MunicipalityInput } from "./MunicipalityInput";

// Only offer a companion for an explicit, single-service brief. Keep the
// existing form checkboxes as the sole source of submitted service values.
const companion: Partial<Record<ContactServiceOption, ContactServiceOption>> = {
  "Měření vibrací": "Měření hluku a akustika",
  "Měření hluku a akustika": "Měření vibrací",
  "Hlukové studie": "Rozptylové studie",
  "Rozptylové studie": "Hlukové studie",
  "Měření emisí": "Provozní řády",
  "Provozní řády": "Měření emisí",
  "Kolaudační měření": "Měření osvětlení",
  "Měření nové haly": "Měření pracovního prostředí"
};

const examples: Partial<Record<ContactServiceOption, string>> = {
  "Měření hluku a akustika": "Například: Potřebujeme změřit hluk z nové vzduchotechniky v Táboře. V provozu je i v noci.",
  "Hlukové studie": "Například: Projektujeme výrobní halu poblíž obytné zástavby. Potřebujeme posoudit hluk z dopravy a chlazení.",
  "Rozptylové studie": "Například: Rozšiřujeme lakovnu a potřebujeme posoudit vliv nového výduchu na okolí.",
  "Měření vibrací": "Například: Chceme změřit vibrace při práci s bruskou a při jízdě na vysokozdvižném vozíku.",
  "Měření mikroklimatu": "Například: U montážních stolů je po výměně vzduchotechniky průvan.",
  "Měření pracovního prostředí": "Například: Zavádíme druhou směnu ve svařovně. Potřebujeme podklady pro kategorizaci prací.",
  "Kolaudační měření": "Například: V únoru předáváme sklad v Písku. V příloze posílám požadavky na měření.",
  "Měření nové haly": "Například: Hala je hotová, stroje se teprve montují. Která měření už můžeme objednat?",
  "Měření emisí": "Například: Potřebujeme změřit emise ze dvou kotlů. Přikládám poslední protokol.",
  "Povolení provozu zdroje": "Například: Měníme technologii lakovny a potřebujeme připravit změnu povolení.",
  "Imisní a hlukové dopady záměrů": "Například: Zvyšujeme kapacitu areálu. Potřebujeme posoudit hluk a vliv dopravy na ovzduší."
};

type Status = "idle" | "loading" | "success" | "error";

function hasTextEdits(form: HTMLFormElement) {
  return ["name", "email", "phone", "message", "location", "deadline"].some(key => {
    const field = form.elements.namedItem(key);
    return (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) &&
      field.value !== field.defaultValue;
  });
}

function fileSize(bytes: number, locale: string) {
  const mb = bytes >= 1024 * 1024;
  const amount = mb ? bytes / (1024 * 1024) : Math.ceil(bytes / 1024);
  return amount.toLocaleString(locale, { maximumFractionDigits: 2 }) + (mb ? " MB" : " kB");
}

type Props = {
  fromGuide?: boolean;
  serviceChoices: ReturnType<typeof getPriorityContactServiceChoices>;
  initialCategory?: InquiryCategoryId;
  initialMessage?: string;
  initialDistrict?: string;
  initialServices?: ContactServiceOption[];
};

export function ContactForm({
  fromGuide = false,
  serviceChoices,
  initialCategory = "nevim",
  initialMessage = "",
  initialDistrict,
  initialServices = []
}: Props) {
  const locale = useLocale();
  const t = useTranslations("contactForm");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [contactChannelError, setContactChannelError] = useState(false);
  const [attachmentError, setAttachmentError] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [draggingFiles, setDraggingFiles] = useState(false);
  const [edited, setEdited] = useState(false);
  const attachmentBytes = attachments.reduce((sum, file) => sum + file.size, 0);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const submitting = useRef(false);
  const measured = useRef(new Set<string>());
  function measureOnce(stage: "focus" | "edit") {
    if (measured.current.has(stage) || !["pending", "loaded"].includes(leadMeasurementState())) return;
    measured.current.add(stage);
    sendGtagEvent("inquiry_form_" + stage, { form_id: "poptavkovy-formular" });
  }
  // The initial selection arrives after hydration. An explicit empty list
  // means the visitor cleared the selection and must not be prefilled again.
  const [serviceEdits, setSelectedServices] = useState<ContactServiceOption[] | null>(null);
  const [ticket, setTicket] = useState("");
  const selectedServices = serviceEdits ?? initialServices;
  const checkedEarlyEdits = useRef(false);
  const hasDraft = edited || attachments.length > 0 ||
    selectedServices.length !== initialServices.length ||
    selectedServices.some(service => !initialServices.includes(service));
  const extra = initialServices.length === 1 ? companion[initialServices[0]] : undefined;
  const visibleServiceChoices = includeInitialContactServiceChoices(
    locale,
    serviceChoices,
    extra ? [...initialServices, extra] : initialServices
  );
  const suggested = extra && selectedServices.includes(initialServices[0]) &&
    selectedServices.every(service => service === initialServices[0] || service === extra)
    ? visibleServiceChoices.find(choice => choice.value === extra) : undefined;
  function changeService(value: ContactServiceOption, add: boolean) {
    setSelectedServices(current => {
      const services = current ?? initialServices;
      return add ? [...new Set([...services, value])] : services.filter(item => item !== value);
    });
  }
  const inquiryCategory =
    selectedServices.length > 0 || initialServices.length > 0
      ? resolveInquiryCategory(selectedServices)
      : initialCategory;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  const sendFailureMessage = t.sendFailure
    .replace("{email}", company.email)
    .replace("{phone}", company.phones[0]);

  function reportIssue(reason: "contact" | "validation" | "attachment" | "verification" | "delivery" | "connection") {
    sendGtagEvent("inquiry_error_" + reason, { form_id: "poptavkovy-formular" });
  }

  function updateAttachments(files: File[]) {
    const error = getAttachmentError(files);
    setAttachments(files);
    if (error) reportIssue("attachment");
    setAttachmentError(error ? t[error] : "");
  }

  function adoptEarlyEdits(form: HTMLFormElement | null) {
    if (!form || checkedEarlyEdits.current) return;
    checkedEarlyEdits.current = true;
    if (hasTextEdits(form)) setEdited(true);
    const early = Array.from(form.querySelectorAll<HTMLInputElement>("input[name=services]:checked"));
    if (early.length && !initialServices.length) {
      setSelectedServices(visibleServiceChoices
        .filter(({ value }) => early.some(field => field.value === value))
        .map(({ value }) => value));
    }
    const picker = form.querySelector<HTMLInputElement>("#contact-attachments-input");
    if (picker?.files?.length) {
      updateAttachments(Array.from(picker.files));
      picker.value = "";
    }
  }

  function addFiles(form: HTMLFormElement, files: File[], focus: boolean) {
    if (!files.length || submitting.current) return;
    const details = form.querySelector<HTMLDetailsElement>(".contact-form-supplements");
    if (details) details.open = true;
    updateAttachments([...attachments, ...files]);
    if (focus) form.querySelector<HTMLInputElement>("#contact-attachments-input")?.focus();
  }

  function handleDrop(event: React.DragEvent<HTMLFormElement>) {
    setDraggingFiles(false);
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    addFiles(event.currentTarget, Array.from(event.dataTransfer.files), true);
  }

  function handlePaste(event: React.ClipboardEvent<HTMLFormElement>) {
    const images = Array.from(event.clipboardData.files).filter(file => file.type.startsWith("image/"));
    if (!images.length) return;
    event.preventDefault();
    addFiles(event.currentTarget, images, false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    // Both the picker and drop zone append to the same list. Keep the native
    // multipart field as a fallback for submissions without JavaScript.
    if (attachments.length) {
      formData.delete("attachments");
      for (const file of attachments) formData.append("attachments", file);
    }
    const isHoneypotSubmission = Boolean(String(formData.get("website") ?? "").trim());
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!email && !phone) {
      reportIssue("contact");
      setContactChannelError(true);
      setStatus("error");
      setFeedback("");
      form.querySelector<HTMLInputElement>("#contact-email-input")?.focus();
      return;
    }

    setContactChannelError(false);
    const files = formData.getAll("attachments").filter((entry): entry is File => typeof entry !== "string");
    const uploadError = getAttachmentError(files);
    setAttachmentError(uploadError ? t[uploadError] : "");
    if (uploadError) {
      reportIssue("attachment");
      setStatus("error");
      setFeedback("");
      const supplements = form.querySelector<HTMLDetailsElement>(".contact-form-supplements");
      if (supplements) supplements.open = true;
      form.querySelector<HTMLInputElement>("#contact-attachments-input")?.focus();
      return;
    }

    if (turnstileSiteKey && !formData.get("cf-turnstile-response")) {
      reportIssue("verification");
      setStatus("error");
      setFeedback(locale === "cs"
        ? "Vyčkejte na ověření proti spamu a zkuste zprávu odeslat znovu. Vyplněné údaje zůstanou ve formuláři."
        : locale === "de" ? "Bitte warten Sie auf die Sicherheitsprüfung und senden Sie die Anfrage erneut. Ihre Eingaben bleiben erhalten."
        : "Please wait for verification and submit again. Your entries will stay in the form.");
      return;
    }
    submitting.current = true;
    setStatus("loading");
    setFeedback(t.sending);

    try {
      if (leadMeasurementState() === "loaded" && process.env.NEXT_PUBLIC_SERVER_LEADS === "1") {
        await attachSession(formData);
      }
      const measurement = leadMeasurementState();
      formData.set("measurementState", measurement);
      if (fromGuide && measurement === "loaded") formData.set("inquiryOrigin", "pruvodce");
      if ((measurement === "loaded" || measurement === "pending") && typeof document !== "undefined") {
        formData.set("contactSource", contactSource(window.location.href, document.referrer));
      }
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Accept-Language": locale },
        body: formData
      });
      const result = (await response.json()) as {
        ok: boolean;
        message: string;
        leadId?: string;
        sourceTicket?: string;
        serverScheduled?: boolean;
        issue?: string;
      };

      if (!response.ok || !result.ok) {
        reportIssue(result.issue === "verification" ? "verification" : response.status === 400 ? "validation" : "delivery");
        setStatus("error");
        setFeedback(result.message || sendFailureMessage);
        if (turnstileSiteKey) setTurnstileResetKey((current) => current + 1);
        return;
      }

      setStatus("success");
      setFeedback(result.message || t.successMessage);
      const { category: categoryForEvent, selectedServices: servicesForEvent } = readSubmittedInquiry(formData);
      const locationProvided = Boolean(String(formData.get("location") ?? "").trim());
      const deadlineProvided = Boolean(String(formData.get("deadline") ?? "").trim());
      form.reset();
      setAttachments([]);
      setSelectedServices([]);
      if (!isHoneypotSubmission && result.leadId) {
        setTicket(result.sourceTicket || "");
        if (!result.serverScheduled) sendGtagEvent("generate_lead", {
          form_id: "poptavkovy-formular",
          ...(fromGuide ? { inquiry_origin: "pruvodce" } : {}),
          inquiry_category: categoryForEvent,
          service_interest: serviceInterest(servicesForEvent) || categoryForEvent,
          service_count: servicesForEvent.length,
          lead_has_location: locationProvided,
          lead_has_deadline: deadlineProvided,
          lead_id: result.leadId
        });
      }
    } catch {
      reportIssue("connection");
      setStatus("error");
      setFeedback(sendFailureMessage);
      if (turnstileSiteKey) setTurnstileResetKey((current) => current + 1);
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div id="poptavkovy-formular" className="contact-form-success" role="status" data-clarity-mask="true">
        <h2 id="poptavka-heading" className="contact-form-title">
          {t.successTitle}
        </h2>
        <p className="contact-form-success-message">{feedback}</p>
        {ticket && <InquirySource ticket={ticket} locale={locale} />}
        <p className="contact-form-survey-note muted">
          {t.surveyAfterSuccess}{" "}
          <LocaleLink href="/dotaznik-spokojenosti">{t.surveyAfterSuccessLink}</LocaleLink>.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={adoptEarlyEdits}
      id="poptavkovy-formular"
      data-clarity-mask="true"
      className="contact-quick-form"
      aria-labelledby="poptavka-heading"
      method="post"
      action="/api/contact/"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      onInvalidCapture={() => reportIssue("validation")}
      data-file-drag={draggingFiles || undefined}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = submitting.current ? "none" : "copy";
        setDraggingFiles(!submitting.current);
      }}
      onDragLeave={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
        setDraggingFiles(false);
      }}
      onDrop={handleDrop}
      onPaste={handlePaste}
      onFocusCapture={event => {
        if (event.isTrusted && event.target.matches("input:not([type=hidden]):not([name=website]), textarea, select")) measureOnce("focus");
      }}
      onSubmitCapture={event => {
        if (event.isTrusted && !submitting.current) sendGtagEvent("inquiry_attempt", { form_id: "poptavkovy-formular" });
      }}
      onInput={event => {
        if (event.isTrusted && (event.target as Element).matches("input:not([type=hidden]):not([name=website]), textarea, select")) measureOnce("edit");
        setEdited(hasTextEdits(event.currentTarget));
      }}
    >
      {hasDraft && <DraftGuard message={t.leaveDraft} />}
      {draggingFiles && <div className="contact-file-drop-hint">{t.dropFiles}</div>}
      <header className="contact-form-header">
        <h2 id="poptavka-heading" className="contact-form-title" aria-live="polite">
          {selectedServices.length ? <>
            <span className="contact-form-topic">{t.selectedServices}</span>
            <span className={selectedServices.length > 1 ? "contact-form-topics" : undefined}>
              {selectedServices.map(value => visibleServiceChoices.find(choice => choice.value === value)?.label ?? value).join(", ")}
            </span>
          </> : t.formTitle}
        </h2>
        <p className="contact-form-lead">{locale === "cs" ? "Popište krátce zadání, uveďte jméno a e-mail nebo telefon. Podklady můžete dodat později. Odpovíme do 24 hodin." : locale === "en" ? "We will respond to your inquiry within 24 hours." : t.formLead}</p>
      </header>
      {turnstileSiteKey && (
        <noscript>
          <div className="contact-form-feedback" data-nosnippet="">
            {t.noScriptIntro} <a href={`mailto:${company.email}`}>{company.email}</a>{" "}
            {t.fallbackOr} <a href={`tel:${company.phones[0].replace(/\s+/g, "")}`}>{company.phones[0]}</a>.
          </div>
        </noscript>
      )}

      <div className="contact-form-honeypot" hidden aria-hidden="true" data-nosnippet="">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <input type="hidden" name="inquiryCategory" value={inquiryCategory} />

      <div className="contact-form-grid">
        <div className="contact-form-col contact-form-col--message">
          {initialDistrict && (
            <MunicipalityInput name="location" defaultValue={t.districtPrefix + " " + initialDistrict} />
          )}
          <p className="contact-form-message-field">
            <label>
              {t.messageLabel}
              <br />
              <textarea
                name="message"
                rows={6}
                required
                maxLength={10000}
                defaultValue={initialMessage}
                placeholder={locale === "cs"
                  ? (selectedServices.length === 1 && examples[selectedServices[0]]) ||
                    "Popište prosím provoz, místo a to, s čím potřebujete pomoci."
                  : t.messagePlaceholder}
              />
              <span className="contact-file-meta contact-paste-hint">{t.pasteHint}</span>
            </label>
          </p>
        </div>
        <div className="contact-form-col contact-form-col--identity">
          <p>
            <label>
              {t.nameLabel}
              <br />
              <input name="name" required autoComplete="name" maxLength={200} />
            </label>
          </p>

          <p
            id="contact-channel-hint"
            className={`contact-form-channel-hint ${contactChannelError ? "contact-form-feedback-error" : "muted"}`}
            role={contactChannelError ? "alert" : undefined}
          >
            {contactChannelError ? t.contactRequired : <strong>{t.contactChannelHint}</strong>}
          </p>

          <p>
            <label htmlFor="contact-email-input">
              {t.emailLabel}
              <br />
              <input
                id="contact-email-input"
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                aria-describedby="contact-channel-hint"
                aria-invalid={contactChannelError || undefined}
                onChange={(event) => {
                  if (event.currentTarget.value.trim()) setContactChannelError(false);
                }}
              />
            </label>
          </p>
          <p>
            <label htmlFor="contact-phone-input">
              {t.phoneLabel}
              <br />
              <input
                id="contact-phone-input"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                aria-describedby="contact-channel-hint"
                aria-invalid={contactChannelError || undefined}
                onChange={(event) => {
                  if (event.currentTarget.value.trim()) setContactChannelError(false);
                }}
              />
            </label>
          </p>
        </div>
      </div>

      <details className="contact-form-details contact-form-supplements">
        <summary>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M20 11 11 20a6 6 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8" />
          </svg>
          <span>{initialDistrict ? t.optionalAttachmentsDeadline : t.optionalDetails}</span>
          {attachments.length > 0 && <span className="contact-file-count"> ({attachments.length})</span>}
        </summary>
        <div className="contact-form-supplements-grid">
          <div className="contact-form-col">
          <p>
            <span className="contact-form-label-row">
              <label htmlFor="contact-attachments-input">{t.attachmentLabel}</label>
              <span className="form-info-tip">
                <button
                  type="button"
                  className="form-info-tip-trigger"
                  aria-label={t.attachmentTooltipAria}
                  aria-describedby="contact-attachment-tooltip"
                >
                  i
                </button>
                <span id="contact-attachment-tooltip" role="tooltip" className="form-info-tip-panel">
                  {t.attachmentTooltip}
                </span>
              </span>
            </span>
            {locale !== "de" && <span className="contact-file-meta">{t.formLead}</span>}
            <span className="contact-file-picker">
              <span className="contact-file-action" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 16V3m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
                </svg>
                <span>{t.chooseFiles}<span className="contact-file-drag-copy"> {t.dragFiles}</span></span>
              </span>
              <input
                id="contact-attachments-input"
                type="file"
                name="attachments"
                multiple
                disabled={status === "loading"}
                aria-invalid={Boolean(attachmentError) || undefined}
                aria-describedby={attachmentError ? "contact-file-limits contact-file-total contact-attachments-error" : "contact-file-limits contact-file-total"}
                onChange={(event) => {
                  const files = Array.from(event.currentTarget.files ?? []);
                  if (files.length) updateAttachments([...attachments, ...files]);
                  event.currentTarget.value = "";
                }}
                accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/zip,image/jpeg,image/png"
              />
            </span>
            <span id="contact-file-limits" className="contact-file-meta">{t.attachmentLimits}</span>
            <span id="contact-file-total" className="contact-file-meta" role="status">
              {attachments.length > 0 && `${t.fileTotal} ${attachments.length}/${FORM_LIMITS.maxAttachments}, ${fileSize(attachmentBytes, locale)} / 4 MB`}
            </span>
            {attachmentError ? (
              <span id="contact-attachments-error" role="alert" className="contact-form-feedback contact-form-feedback-error">
                {attachmentError}
              </span>
            ) : null}
          </p>
          {attachments.length > 0 && (
            <ul className="contact-file-list">
              {attachments.map((file, index) => (
                <li key={index}>
                  <span>
                    <bdi>{file.name}</bdi>
                    <span className="contact-file-meta">{fileSize(file.size, locale)}</span>
                    {!file.size || getAttachmentError([file]) === "invalidAttachment" ? (
                      <span className="contact-form-feedback-error">{file.size ? t.unsupportedFile : t.emptyFile}</span>
                    ) : null}
                  </span>
                  <button type="button" disabled={status === "loading"}
                    aria-label={`${t.removeFile}: ${file.name}`}
                    onClick={(event) => {
                      updateAttachments(attachments.filter((_, i) => i !== index));
                      event.currentTarget.form?.querySelector<HTMLInputElement>("#contact-attachments-input")?.focus();
                    }}>
                    {t.removeFile}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {attachmentError && (
            <button type="button" className="contact-replace-files" onClick={(event) => {
              const form = event.currentTarget.form;
              const files = form?.querySelector<HTMLInputElement>("#contact-attachments-input");
              if (!files) return;
              files.value = "";
              updateAttachments([]);
              const message = form?.querySelector<HTMLTextAreaElement>("textarea[name=message]");
              message?.focus();
              if (message) message.setSelectionRange(message.value.length, message.value.length);
            }}>{t.replaceAttachments}</button>
          )}
          <details className="contact-form-details contact-attachment-help" open={attachmentError === t.attachmentsTooLarge || undefined}>
            <summary id="contact-attachments-help">{t.largeAttachmentsTitle}</summary>
            <p>{t.largeAttachmentsHelp} <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
          </details>
          </div>
          <div className="contact-form-col">
            {!initialDistrict && <MunicipalityInput name="location" />}
            <p>
              <label>
                {t.deadlineLabel}
                <br />
                <input name="deadline" maxLength={200} placeholder={t.deadlinePlaceholder} />
              </label>
            </p>
          </div>
        </div>
      </details>

      {suggested && (
        <button type="button" className="contact-add-service" aria-pressed={selectedServices.includes(suggested.value)}
          onClick={() => changeService(suggested.value, !selectedServices.includes(suggested.value))}>
          {selectedServices.includes(suggested.value)
            ? (locale === "cs" ? "Odebrat" : locale === "de" ? "Entfernen" : "Remove")
            : (locale === "cs" ? "Přidat" : locale === "de" ? "Hinzufügen" : "Add")}
          {": "}{suggested.label}
        </button>
      )}
      <details className="contact-form-details contact-form-services">
        <summary>{selectedServices.length > 0 ? t.changeServices : t.chooseServices}</summary>
      <fieldset className="contact-service-choices">
        <legend>{t.serviceLabel}</legend>
        <p className="contact-service-choices-hint muted">{t.serviceHint}</p>
        <div className="contact-service-choices-grid">
          {visibleServiceChoices.map((service) => {
            const checked = selectedServices.includes(service.value);
            return (
              <label key={service.value} className="contact-service-choice">
                <input
                  type="checkbox"
                  name="services"
                  value={service.value}
                  checked={checked}
                  onChange={event => changeService(service.value, event.target.checked)}
                />
                <span>{service.label}</span>
              </label>
            );
          })}
        </div>
        {selectedServices
          .filter((service) => !visibleServiceChoices.some((choice) => choice.value === service))
          .map((service) => (
            <input key={service} type="hidden" name="services" value={service} />
          ))}
      </fieldset>
      </details>

      <p>
        <label className="contact-service-option">
          <input type="checkbox" name="consent" required />
          <span>
            {t.consentPrefix}{" "}
            <LocaleLink href={legalPaths.privacy}>{t.consentPrivacyLink}</LocaleLink>.
          </span>
        </label>
      </p>

      {turnstileSiteKey ? (
        <TurnstileField key={turnstileResetKey} siteKey={turnstileSiteKey} locale={locale} />
      ) : null}

      <button type="submit" className="button contact-form-submit" disabled={status === "loading"}>
        {status === "loading" ? t.submitting : t.submit}
      </button>

      {feedback ? (
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`contact-form-feedback contact-form-feedback-${status}`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
