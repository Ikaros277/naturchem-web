"use client";

import { useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/locale-context";

// ČSÚ, CISOB 43, 21 Dec 2026: distinct names and names shared by several municipalities.
// https://apl.czso.cz/iSMS/do_cis_export?kodcis=43&typdat=0&cisjaz=203&format=2
export function normalizeTown(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
}

async function loadTowns() {
  const { default: data } = await import("@/lib/czech-municipalities.json");
  return {
    entries: data.names.map(name => ({ name, key: normalizeTown(name) })),
    ambiguous: new Set(data.ambiguous.map(normalizeTown))
  };
}

type Places = Awaited<ReturnType<typeof loadTowns>>;
let loading: Promise<Places> | undefined;

export function MunicipalityInput({ name, defaultValue = "" }: { name: string; defaultValue?: string }) {
  const t = useTranslations("contactForm");
  const input = useRef<HTMLInputElement>(null);
  const [places, setPlaces] = useState<Places>();
  const [query, setQuery] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const term = normalizeTown(query);
  const options = places && open && term.length >= 2
    ? places.entries.filter(entry => entry.key.startsWith(term)).slice(0, 5) : [];
  const visible = options.length > 0;
  const ambiguous = places?.ambiguous.has(term);

  function choose(value: string) {
    if (!input.current) return;
    input.current.value = value;
    input.current.dispatchEvent(new Event("input", { bubbles: true }));
    setQuery(value);
    setOpen(false);
    setActive(-1);
    input.current.focus();
  }

  return <div className="contact-town">
    <label htmlFor="contact-town">{t.locationLabel}</label>
    <input id="contact-town" ref={input} name={name} autoComplete="off" maxLength={200}
      defaultValue={defaultValue}
      role="combobox" aria-autocomplete="list" aria-expanded={visible}
      aria-controls={visible ? "contact-town-list" : undefined}
      aria-activedescendant={options[active] ? "town-" + active : undefined}
      aria-describedby={ambiguous ? "contact-district" : undefined}
      placeholder={t.locationPlaceholder}
      onFocus={() => {
        if (!places) {
          loading ??= loadTowns();
          void loading.then(setPlaces).catch(() => { loading = undefined; });
        }
      }}
      onInput={event => { setQuery(event.currentTarget.value); setActive(-1); setOpen(true); }}
      onBlur={() => { setOpen(false); setActive(-1); }}
      onKeyDown={event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Escape" && visible) {
          event.preventDefault();
          setOpen(false);
          setActive(-1);
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          if (!visible) { setOpen(true); return; }
          event.preventDefault();
          setActive(event.key === "ArrowDown" ? (active + 1) % options.length :
            active <= 0 ? options.length - 1 : active - 1);
        } else if (event.key === "Enter" && options[active]) {
          event.preventDefault();
          choose(options[active].name);
        }
      }}
    />
    {visible && <ul id="contact-town-list" role="listbox" aria-label={t.townOptions}>
      {options.map((entry, i) => <li key={entry.name} role="option" aria-selected={i === active}
        id={"town-" + i} onMouseDown={event => event.preventDefault()}
        onClick={() => choose(entry.name)}>{entry.name}</li>)}
    </ul>}
    {ambiguous && <span className="contact-file-meta" id="contact-district" role="status">{t.districtHint}</span>}
  </div>;
}
