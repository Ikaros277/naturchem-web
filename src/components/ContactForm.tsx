"use client";

import { useRef, useState } from "react";

import { legalPaths } from "@/lib/legal";
import { resolveInquiryCategory, type InquiryCategoryId } from "@/lib/contact-inquiry";
import type { ContactServiceOption } from "@/lib/contact-services";
import { sendGtagEvent } from "@/lib/gtag";
import {
  includeInitialContactServiceChoices,
  type getPriorityContactServiceChoices
} from "@/lib/i18n/contact-inquiry-i18n";
import { useLocale, useTranslations } from "@/lib/i18n/locale-context";
import { LocaleLink } from "@/lib/i18n/locale-link";
import { company } from "@/lib/site";
import { getAttachmentError } from "@/lib/attachment-validation";
import { TurnstileField } from "@/components/TurnstileField";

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

type Props = {
  fromGuide?: boolean;
  serviceChoices: ReturnType<typeof getPriorityContactServiceChoices>;
  initialCategory?: InquiryCategoryId;
  initialMessage?: string;
  initialServices?: ContactServiceOption[];
};

export function ContactForm({
  fromGuide = false,
  serviceChoices,
  initialCategory = "nevim",
  initialMessage = "",
  initialServices = []
}: Props) {
  const locale = useLocale();
  const t = useTranslations("contactForm");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [contactChannelError, setContactChannelError] = useState(false);
  const [attachmentError, setAttachmentError] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const submitting = useRef(false);
  const [selectedServices, setSelectedServices] = useState<ContactServiceOption[]>(initialServices);
  const visibleServiceChoices = includeInitialContactServiceChoices(
    locale,
    serviceChoices,
    initialServices
  );
  const inquiryCategory =
    selectedServices.length > 0 ? resolveInquiryCategory(selectedServices) : initialCategory;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  const sendFailureMessage = t.sendFailure
    .replace("{email}", company.email)
    .replace("{phone}", company.phones[0]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const isHoneypotSubmission = Boolean(String(formData.get("website") ?? "").trim());
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!email && !phone) {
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
      setStatus("error");
      setFeedback("");
      const supplements = form.querySelector<HTMLDetailsElement>(".contact-form-supplements");
      if (supplements) supplements.open = true;
      form.querySelector<HTMLInputElement>("#contact-attachments-input")?.focus();
      return;
    }

    submitting.current = true;
    setStatus("loading");
    setFeedback(t.sending);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Accept-Language": locale },
        body: formData
      });
      const result = (await response.json()) as {
        ok: boolean;
        message: string;
        leadId?: string;
      };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setFeedback(result.message || sendFailureMessage);
        if (turnstileSiteKey) setTurnstileResetKey((current) => current + 1);
        return;
      }

      setStatus("success");
      setFeedback(result.message || t.successMessage);
      const categoryForEvent = inquiryCategory;
      const servicesForEvent = [...selectedServices];
      const locationProvided = Boolean(String(formData.get("location") ?? "").trim());
      const deadlineProvided = Boolean(String(formData.get("deadline") ?? "").trim());
      form.reset();
      setSelectedServices([]);
      if (!isHoneypotSubmission && result.leadId) {
        sendGtagEvent("generate_lead", {
          form_id: "poptavkovy-formular",
          ...(fromGuide ? { inquiry_origin: "pruvodce" } : {}),
          inquiry_category: categoryForEvent,
          service_interest: servicesForEvent.join(" | ") || categoryForEvent,
          service_count: servicesForEvent.length,
          lead_has_location: locationProvided,
          lead_has_deadline: deadlineProvided,
          lead_id: result.leadId
        });
      }
    } catch {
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
        <p className="contact-form-survey-note muted">
          {t.surveyAfterSuccess}{" "}
          <LocaleLink href="/dotaznik-spokojenosti">{t.surveyAfterSuccessLink}</LocaleLink>.
        </p>
      </div>
    );
  }

  return (
    <form
      id="poptavkovy-formular"
      data-clarity-mask="true"
      className="contact-quick-form"
      aria-labelledby="poptavka-heading"
      method="post"
      action="/api/contact/"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
    >
      <header className="contact-form-header">
        <h2 id="poptavka-heading" className="contact-form-title">
          {t.formTitle}
        </h2>
        <p className="contact-form-lead">{t.formLead}</p>
      </header>
      {turnstileSiteKey && (
        <noscript>
          <div className="contact-form-feedback" data-nosnippet="">
            {t.noScriptIntro} <a href={`mailto:${company.email}`}>{company.email}</a>{" "}
            {t.fallbackOr} <a href={`tel:${company.phones[0].replace(/\s+/g, "")}`}>{company.phones[0]}</a>.
          </div>
        </noscript>
      )}
      {selectedServices.length > 0 ? (
        <p className="contact-selected-services" aria-live="polite">
          <strong>{t.selectedServices}</strong>{" "}
          {selectedServices.map(value => visibleServiceChoices.find(choice => choice.value === value)?.label ?? value).join(", ")}
        </p>
      ) : null}

      <div className="contact-form-honeypot" hidden aria-hidden="true" data-nosnippet="">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <input type="hidden" name="inquiryCategory" value={inquiryCategory} />

      <div className="contact-form-grid">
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
            {contactChannelError ? t.contactRequired : t.contactChannelHint}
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

        <div className="contact-form-col contact-form-col--message">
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
            </label>
          </p>

        </div>
      </div>

      <details className="contact-form-details contact-form-supplements">
        <summary>{t.optionalDetails}</summary>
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
            <input
              id="contact-attachments-input"
              type="file"
              name="attachments"
              multiple
              aria-invalid={Boolean(attachmentError) || undefined}
              aria-describedby={attachmentError ? "contact-attachments-help contact-attachments-error" : "contact-attachments-help"}
              onChange={(event) => {
                const error = getAttachmentError(Array.from(event.currentTarget.files ?? []));
                setAttachmentError(error ? t[error] : "");
              }}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/zip,image/jpeg,image/png"
            />
            {attachmentError ? (
              <span id="contact-attachments-error" role="alert" className="contact-form-feedback contact-form-feedback-error">
                {attachmentError}
              </span>
            ) : null}
          </p>
          {attachmentError && (
            <button type="button" className="contact-replace-files" onClick={(event) => {
              const form = event.currentTarget.form;
              const files = form?.querySelector<HTMLInputElement>("#contact-attachments-input");
              if (!files) return;
              files.value = "";
              setAttachmentError("");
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
            <p>
              <label>
                {t.locationLabel}
                <br />
                <input
                  name="location"
                  autoComplete="address-level2"
                  maxLength={200}
                  placeholder={t.locationPlaceholder}
                />
              </label>
            </p>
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
                  onChange={(event) => {
                    setSelectedServices((current) =>
                      event.target.checked
                        ? [...new Set([...current, service.value])]
                        : current.filter((value) => value !== service.value)
                    );
                  }}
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
