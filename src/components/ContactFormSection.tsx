"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { sendGtagEvent } from "@/lib/gtag";
import { takeGuideDraft } from "@/lib/guide-handoff";
import { CONTACT_FORM_ID } from "@/lib/contact-url";
import { readContactUrlPrefill } from "@/lib/contact-url-prefill";
import type { getPriorityContactServiceChoices } from "@/lib/i18n/contact-inquiry-i18n";
import { useTranslations } from "@/lib/i18n/locale-context";
import { company } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

type Props = {
  serviceChoices: ReturnType<typeof getPriorityContactServiceChoices>;
};

export function ContactFormFallback() {
  const t = useTranslations("contactForm");
  const phoneHref = `tel:${company.phones[0].replace(/\s/g, "")}`;

  return (
    <div className="contact-form-fallback card" id={CONTACT_FORM_ID}>
      <p>
        {t.fallbackIntro}{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> {t.fallbackOr}{" "}
        <a href={phoneHref}>{company.phones[0]}</a> {t.fallbackSuffix}
      </p>
      <div className="btn-row">
        <a className="button" href={`mailto:${company.email}`}>
          {t.fallbackEmail}
        </a>
        <a className="button secondary" href={phoneHref}>
          {t.fallbackCall}
        </a>
      </div>
    </div>
  );
}

class ContactFormErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <ContactFormFallback />;
    }
    return this.props.children;
  }
}

export function ContactFormSection({ serviceChoices }: Props) {
  const [prefill, setPrefill] = useState(() => ({ ...readContactUrlPrefill(""), fromGuide: false }));
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const defaults = takeGuideDraft(window.location.search) ??
      { ...readContactUrlPrefill(window.location.search), fromGuide: false };
    if (defaults.fromGuide) sendGtagEvent("guide_form_open");
    // A visitor can type before the client bundle arrives. Keep the existing
    // town input in place if replacing it with the district would lose an edit.
    const town = document.querySelector<HTMLInputElement>(`#${CONTACT_FORM_ID} input[name=location]`);
    setPrefill(town?.value ? { ...defaults, initialDistrict: undefined } : defaults);
  }, []);

  useEffect(() => {
    function shouldScrollToForm() {
      const hasQueryPrefill =
        Boolean(prefill.initialMessage) ||
        Boolean(prefill.initialDistrict) ||
        prefill.initialCategory !== undefined ||
        prefill.initialServices.length > 0;
      const hasFormHash = window.location.hash === `#${CONTACT_FORM_ID}`;
      return hasQueryPrefill || hasFormHash;
    }

    function scrollToForm() {
      if (!shouldScrollToForm()) return;
      const el = document.getElementById(CONTACT_FORM_ID);
      if (el && !el.contains(document.activeElement)) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    scrollToForm();
    window.addEventListener("hashchange", scrollToForm);
    return () => window.removeEventListener("hashchange", scrollToForm);
  }, [prefill.initialCategory, prefill.initialMessage, prefill.initialDistrict, prefill.initialServices.length]);

  return (
    <ContactFormErrorBoundary>
      <ContactForm
        fromGuide={prefill.fromGuide}
        serviceChoices={serviceChoices}
        initialCategory={prefill.initialCategory}
        initialMessage={prefill.initialMessage}
        initialDistrict={prefill.initialDistrict}
        initialServices={prefill.initialServices}
      />
    </ContactFormErrorBoundary>
  );
}
