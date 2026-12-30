"use client";

import { useState } from "react";
import { sendGtagEvent } from "@/lib/gtag";

export function PreparationList({ title, items }: { title: string; items: string[] }) {
  const [ready, setReady] = useState<number[]>([]);
  function save() {
    const rows = items.map((item, index) => (ready.includes(index) ? "[x] " : "[ ] ") + item);
    const file = new Blob(["\uFEFF", [title, "Podklady k zakázce", "", ...rows, "", "Místo provozu a poznámky", "", window.location.origin + window.location.pathname].join("\r\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "naturchem-podklady.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    sendGtagEvent("prepare_checklist", { page_path: window.location.pathname });
  }
  return <details>
    <summary>Kontrolní seznam podkladů k uložení</summary>
    <p>Zaškrtněte, co už máte. Po obnovení stránky se výběr smaže. Seznam si můžete uložit i s chybějícími položkami.</p>
    {items.map((item, i) => <label key={item}><input type="checkbox" checked={ready.includes(i)}
      onChange={() => setReady(old => old.includes(i) ? old.filter(n => n !== i) : [...old, i])} />{item}</label>)}
    <span aria-live="polite">Připraveno {ready.length} z {items.length}. </span>
    <button type="button" onClick={save}>Uložit seznam jako TXT</button>
  </details>;
}
