"use client";

import { useState } from "react";
import { answers } from "@/lib/lead-sources";
import type { Locale } from "@/lib/i18n/locales";

const copy = {
  cs: ["Jak jste se o nás dozvěděli? (nepovinné)", "Gemini nebo jiná AI", "Doporučení", "Už jsme spolupracovali", "Jinak", "Děkujeme za odpověď.", "Odpověď se nepodařilo uložit. Poptávku jsme přijali."],
  de: ["Wie haben Sie von uns erfahren? (freiwillig)", "Gemini oder andere KI", "Empfehlung", "Sie sind bereits Kunde", "Sonstiges", "Vielen Dank für Ihre Antwort.", "Antwort nicht gespeichert. Ihre Anfrage ist eingegangen."],
  en: ["How did you hear about us? (optional)", "Gemini or other AI", "Recommendation", "Existing customer", "Other", "Thank you for your feedback.", "We could not save your answer. Your inquiry was received."]
};

export function InquirySource({ ticket, locale }: { ticket: string; locale: Locale }) {
  const [state, setState] = useState("idle");
  const [question, ai, referral, returning, other, thanks, error] = copy[locale];
  const labels = ["Google", "Seznam", "ChatGPT", ai, referral, returning, other];
  async function submit(answer: string) {
    setState("sending");
    try {
      const result = await fetch("/api/inquiry-source/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticket, answer })
      });
      setState(result.ok && (await result.json()).ok ? "done" : "error");
    } catch { setState("error"); }
  }
  if (state === "done") return <p role="status">{thanks}</p>;
  return <section aria-labelledby="source-question">
    <h3 id="source-question">{question}</h3>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {answers.map((answer, i) => <button key={answer} type="button" className="button button-secondary"
        disabled={state === "sending"} onClick={() => submit(answer)}>{labels[i]}</button>)}
    </div>
    {state === "error" && <p role="status">{error}</p>}
  </section>;
}
