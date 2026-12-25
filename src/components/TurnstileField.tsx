"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/locales";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      appearance: "interaction-only";
      language: Locale;
      size: "flexible";
      theme: "light";
    }
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type Props = {
  siteKey: string;
  locale: Locale;
};

export function TurnstileField({ siteKey, locale }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [active, setActive] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  // Observe the start of the form, not the widget far below its first field.
  useEffect(() => {
    const form = containerRef.current?.closest("form");
    if (!form || active) return;
    const activate = () => setActive(true);
    if (location.hash === "#" + form.id || form.contains(document.activeElement)
      || !("IntersectionObserver" in window)) {
      activate();
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) activate();
    }, { rootMargin: "160px 0px" });
    observer.observe(form);
    form.addEventListener("focusin", activate);
    form.addEventListener("pointerdown", activate);
    form.addEventListener("submit", activate);
    return () => {
      observer.disconnect();
      form.removeEventListener("focusin", activate);
      form.removeEventListener("pointerdown", activate);
      form.removeEventListener("submit", activate);
    };
  }, [active]);

  const renderWidget = useCallback(() => {
    if (!containerRef.current || !window.turnstile || widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action: "contact",
      appearance: "interaction-only",
      language: locale,
      size: "flexible",
      theme: "light"
    });
  }, [locale, siteKey]);

  useEffect(
    () => () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
    },
    []
  );

  return (
    <div className="contact-form-turnstile">
      {active && <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
        onReady={renderWidget}
        onError={() => setUnavailable(true)}
      />}
      <div ref={containerRef} />
      {unavailable && <p role="alert">{locale === "cs"
        ? "Ověření se nenačetlo. Zkontrolujte připojení nebo nám napište e-mailem."
        : locale === "de" ? "Die Prüfung konnte nicht geladen werden. Bitte prüfen Sie Ihre Verbindung oder schreiben Sie uns per E-Mail."
        : "Verification could not load. Check your connection or contact us by email."}
        {" "}<a href="mailto:naturchem@naturchem.cz">naturchem@naturchem.cz</a>
      </p>}
    </div>
  );
}
