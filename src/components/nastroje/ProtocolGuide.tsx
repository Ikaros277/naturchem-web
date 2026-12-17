"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { NastrojFormula } from "@/components/nastroje/NastrojFormula";

type TabId = "hluk" | "emise" | "pracovni";

type Term = {
  id: string;
  term: ReactNode;
  plain: string;
  summary: string;
  where: string;
  usage: string;
  formula?: ReactNode;
  caution?: string;
};

type Tab = {
  id: TabId;
  label: string;
  lead: string;
  terms: Term[];
};

const TABS: Tab[] = [
  {
    id: "hluk",
    label: "Hluk",
    lead: "Protokol o měření hluku obvykle obsahuje popis místa měření, dobu měření, výsledné hladiny a nejistotu. Limit a způsob hodnocení určuje předpis nebo rozhodnutí, ne samotný protokol.",
    terms: [
      {
        id: "laeq",
        term: (
          <>
            L<sub>Aeq</sub>
          </>
        ),
        plain: "Ekvivalentní hladina hluku",
        summary:
          "Energeticky průměrná hladina A-vážená za dobu měření. Hluk, který kolísá, se nahradí jednou stálou hladinou se stejnou energií.",
        where:
          "V tabulce výsledků, zpravidla jako LAeq,T s uvedenou dobou měření T. Zkontrolujte, zda je výsledek určen pro den, noc nebo pro konkrétní dobu provozu.",
        usage:
          "Porovnává se s hygienickým limitem pro danou dobu a typ chráněného prostoru. Limit nenajdete v protokolu — vychází z předpisu o ochraně zdraví před hlukem a z klasifikace místa.",
        formula: (
          <>
            L<sub>Aeq,T</sub> = 10 · log<sub>10</sub>( 1/T · ∫ 10<sup>L<sub>A</sub>(t)/10</sup> dt )
          </>
        ),
        caution: "Konkrétní limity vždy ověřte v aktuálním znění předpisu."
      },
      {
        id: "lafmax",
        term: (
          <>
            L<sub>AFmax</sub>
          </>
        ),
        plain: "Maximální hladina (časová váha Fast)",
        summary:
          "Nejvyšší hladina A-vážená, kterou přístroj zaznamenal s časovou konstantou F (rychlá). Zachytí krátké špičky, které se v průměru LAeq ztratí.",
        where:
          "Ve sloupci maxim nebo v popisu jednotlivých událostí (rozjezd, náraz, impulsní zdroj). Měla by být uvedena u stejného měřicího bodu a doby jako LAeq.",
        usage:
          "Hodnotí se, pokud to předpis nebo rozhodnutí u daného typu zdroje a doby vyžaduje. Že se LAFmax použije, neplatí automaticky pro každé měření.",
        caution: "Použitelnost maxim pro posouzení shody vyplývá z předpisu nebo podmínek rozhodnutí."
      },
      {
        id: "lamin",
        term: (
          <>
            L<sub>AFmin</sub> / L<sub>Amin</sub>
          </>
        ),
        plain: "Minimální hladina",
        summary:
          "Nejnižší A-vážená hladina v době měření (často s časovou konstantou F). Ukazuje, jak tiše bylo v nejklidnějším okamžiku — typicky pozadí mezi událostmi.",
        where:
          "Vedle maxim v tabulce výsledků nebo v časovém průběhu. Porovnejte ji s LAeq a LAFmax u stejného bodu a doby.",
        usage:
          "Pomáhá oddělit hluk pozadí od událostí. Samotná minimální hladina se obvykle s limitem přímo nesrovnává; limity se vztahují k LAeq, případně k maximům podle předpisu.",
        caution: "Význam minima závisí na tom, zda měření zachytilo skutečné pauzy v provozu."
      },
      {
        id: "lcpeak",
        term: (
          <>
            L<sub>Cpeak</sub>
          </>
        ),
        plain: "Špičková hladina (C-vážení)",
        summary:
          "Okamžitá špičková hodnota akustického tlaku s frekvenčním vážením C. Zachytí velmi krátké impulzy (rázy, výstřely, údery), které LAeq ani LAFmax plně nepopsují.",
        where:
          "V protokolu z pracovního prostředí u míst s impulsním hlukem, často vedle LAeq a LEX,8h. Jednotka je dB (C peak), ne dB(A).",
        usage:
          "Používá se při hodnocení expozice zaměstnanců impulsnímu hluku. Rozhodné hodnoty a kdy se LCpeak posuzuje stanoví předpis o ochraně zdraví při práci; u venkovního hluku v okolí staveb se obvykle nevyhodnocuje.",
        caution: "LCpeak a LAFmax nejsou zaměnitelné — jiné vážení i jiná časová odezva."
      },
      {
        id: "lan",
        term: (
          <>
            L<sub>A10</sub>, L<sub>A50</sub>, L<sub>A90</sub>
          </>
        ),
        plain: "Statistické (percentilové) hladiny",
        summary:
          "Hladiny překročené po N % doby měření. LA10 je typicky „hlasitější část“ (události), LA50 medián, LA90 klidnější část (orientační pozadí). Všechny jsou A-vážené a vztahují se ke stejnému intervalu T.",
        where:
          "V tabulce statistických hladin nebo v příloze s rozdělením hladin. Musí být uvedena doba T a zda jde o spojité měření, nebo o výběr intervalů.",
        usage:
          "Pomáhají popsat charakter hluku: stálý provoz má LA10 a LA90 blízko sebe, přerušovaný provoz je rozprostře. S hygienickým limitem se obvykle srovnává LAeq; statistické hladiny slouží k výkladu a diagnostice, pokud je předpis nebo zadání výslovně nevyžaduje.",
        formula: (
          <>
            L<sub>AN,T</sub> — hladina překročená po N&nbsp;% doby T
          </>
        ),
        caution: "Bez uvedené doby T a metody výpočtu percentilů výsledky nelze porovnávat mezi protokoly."
      },
      {
        id: "lex8h",
        term: (
          <>
            L<sub>EX,8h</sub>
          </>
        ),
        plain: "Denní expoziční hladina zaměstnance",
        summary:
          "Hladina hluku normalizovaná na osmihodinovou směnu. Zohledňuje, jak dlouho zaměstnanec hluku vystaven je, nejen jak je hluk hlasitý.",
        where:
          "V protokolu z pracovního prostředí u profese nebo pracovního místa, spolu s dobou expozice (Te) a naměřenými LAeq pro jednotlivé činnosti.",
        usage:
          "Porovnává se s hodnotami pro expozici zaměstnanců stanovenými předpisem o ochraně zdraví při práci a podkladem pro kategorizaci prací. U dlouhé expozice na slabším hluku může vyjít vyšší hodnota než u krátké expozice na hlasitém.",
        formula: (
          <>
            L<sub>EX,8h</sub> = L<sub>Aeq,Te</sub> + 10 · log<sub>10</sub>( T<sub>e</sub> / 8 h )
          </>
        ),
        caution: "Rozhodné hodnoty a postup hodnocení jsou dány aktuálním předpisem."
      },
      {
        id: "chraneny-prostor",
        term: "Chráněný prostor",
        plain: "Místo, kde se hluk posuzuje",
        summary:
          "Prostor, pro který předpis stanoví hygienické limity (např. okolí bytových domů, školy, zdravotnická zařízení). Limit se vztahuje k místu u příjemce, ne k hranici provozovny.",
        where:
          "V kapitole o místě měření: popis objektu, poloha měřicího bodu, výška mikrofonu, fotodokumentace a mapa. Bez toho se nedá ověřit, že se měřilo tam, kde se limit posuzuje.",
        usage:
          "Určuje, které limity a jaká doba (den/noc) se použijí. Měření u zdroje nebo na hranici pozemku může být užitečné pro diagnostiku, ale samo o sobě shodu v chráněném prostoru neprokazuje.",
        caution: "Zařazení konkrétního místa do chráněného prostoru je třeba posoudit podle předpisu."
      },
      {
        id: "nejistota",
        term: (
          <>
            Rozšířená nejistota <em>U</em>
          </>
        ),
        plain: "Interval nejistoty výsledku",
        summary:
          "Číslo za znaménkem ±. Říká, v jakém rozmezí se skutečná hodnota pravděpodobně nachází (u rozšířené nejistoty obvykle s koeficientem pokrytí k = 2, tedy zhruba 95 %).",
        where:
          "Vedle výsledku, např. „LAeq = 52,0 ± 2,1 dB“, nebo v samostatné tabulce nejistot. V protokolu bývá uvedeno, jak byla nejistota určena.",
        usage:
          "Při posuzování shody se hodnota a nejistota zvažují společně. Způsob zohlednění nejistoty (pravidlo rozhodování) je dán metodikou, předpisem nebo dohodou s úřadem; měl by být v protokolu zřejmý.",
        caution: "Pokud pravidlo rozhodování v protokolu chybí, vyžádejte si ho od zpracovatele protokolu."
      },
      {
        id: "shoda-hluk",
        term: "Shoda s limitem",
        plain: "Závěr porovnání výsledku s limitem",
        summary:
          "Posouzení, zda výsledek (případně s nejistotou) vyhovuje limitu pro dané místo a dobu.",
        where:
          "V závěru protokolu nebo v samostatném hodnocení či posudku. Protokol o měření sám shodu uvádět nemusí — pak ji najdete v navazujícím dokumentu.",
        usage:
          "Úřad vychází z celého podkladu: místa a doby měření, provozního stavu zdroje, výsledku, nejistoty a použitého limitu. Zkontrolujte, že provoz při měření odpovídal typickému nebo nejhoršímu provoznímu stavu.",
        caution: "Závěr o shodě je odborné hodnocení konkrétní situace, ne obecné pravidlo."
      }
    ]
  },
  {
    id: "emise",
    label: "Emise",
    lead: "Protokol o měření emisí ukazuje koncentrace látek ve spalinách a podmínky, za kterých se naměřily. Teprve společně s podmínkami povolení lze posoudit shodu.",
    terms: [
      {
        id: "suchy-plyn",
        term: "Suchý plyn",
        plain: "Koncentrace bez vodní páry",
        summary:
          "Výsledek vztažený k plynu po odečtení vodní páry. Vlhkost spalin se mění s palivem i počasím, proto se pro srovnání obvykle používá suchý plyn.",
        where:
          "V záhlaví tabulky výsledků nebo v poznámce pod ní (např. „vztaženo na suchý plyn“). Vlhkost spalin bývá uvedena samostatně.",
        usage:
          "Emisní limit je obvykle stanoven pro určitý stav plynu — nejčastěji suchý. Porovnat suchý a vlhký plyn nelze bez přepočtu, proto zkontrolujte, na co se limit v povolení vztahuje.",
        caution: "Způsob vztažení limitu vždy ověřte v povolení nebo předpisu."
      },
      {
        id: "normalni-podminky",
        term: "Normální stavové podmínky",
        plain: "Společný referenční stav plynu",
        summary:
          "Přepočet objemu plynu na stanovenou teplotu a tlak, aby bylo možné srovnávat měření při různé teplotě a tlaku. Obvykle se uvádí 273,15 K a 101,325 kPa.",
        where:
          "V jednotce (např. mg/m³ při normálních podmínkách) nebo v metodické části protokolu s přepočtem objemu.",
        usage:
          "Koncentrace v mg/m³ bez uvedeného stavu nejsou jednoznačné. Při porovnání s limitem musí sedět stejné podmínky, jaké předpokládá povolení.",
        formula: (
          <>
            V<sub>n</sub> = V · (p / 101,325) · (273,15 / T)
          </>
        )
      },
      {
        id: "o2-reference",
        term: (
          <>
            O<sub>2</sub> reference
          </>
        ),
        plain: "Referenční obsah kyslíku ve spalinách",
        summary:
          "Spaliny jsou častěji naředěné vzduchem, než by odpovídalo spalování. Aby šlo výsledky srovnávat, přepočtou se na stejný obsah kyslíku.",
        where:
          "V tabulce vedle naměřené koncentrace a naměřeného O₂, často jako dva sloupce: „při naměřeném O₂“ a „při referenčním O₂“.",
        usage:
          "Limit se v povolení uvádí pro konkrétní referenční O₂ (podle typu zdroje a paliva). Porovnávejte přepočtenou hodnotu, ne surovou. Přepočet si můžete zkusit v našem nástroji.",
        formula: (
          <>
            c<sub>ref</sub> = c<sub>m</sub> · (21 − O<sub>2,ref</sub>) / (21 − O<sub>2,m</sub>)
          </>
        ),
        caution: "Referenční O₂ stanoví povolení nebo předpis pro daný zdroj, ne měřicí laboratoř."
      },
      {
        id: "hmotnostni-tok",
        term: "Hmotnostní tok",
        plain: "Množství látky vypuštěné za hodinu",
        summary:
          "Součin naměřené koncentrace a objemového toku spalin za stejných podmínek: suchý plyn, normální stav a skutečný obsah O₂. Koncentraci přepočtenou na referenční O₂ se skutečným průtokem nenásobte, výsledek by se zkreslil o přepočítací faktor.",
        where:
          "V tabulce výsledků jako kg/h nebo g/h, vedle průtoku spalin (m³/h) a podmínek přepočtu.",
        usage:
          "Hmotnostní tok se používá tam, kde ho vyžaduje povolení, evidence nebo hlášení. Při malé koncentraci a velkém průtoku může vyjít vyšší než při vysoké koncentraci a malém průtoku.",
        formula: (
          <>
            ṁ = c<sub>m</sub> · V̇<sub>n</sub>
          </>
        ),
        caution: "Použití hmotnostního toku (limit, poplatky, oznamování) vyplývá z konkrétního povolení a předpisů."
      },
      {
        id: "emisni-limit",
        term: "Emisní limit",
        plain: "Nejvyšší povolená hodnota podle povolení",
        summary:
          "Číslo, které stanoví předpis nebo rozhodnutí pro daný zdroj a látku, včetně způsobu vztažení (suchý plyn, referenční O₂, doba průměrování).",
        where:
          "V povolení provozu, integrovaném povolení nebo provozním řádu — ne v samotném protokolu. V protokolu si ověřte, že jednotky a podmínky výsledku odpovídají limitu.",
        usage:
          "Shoda se posuzuje porovnáním výsledku, přepočteného do stejných podmínek, s limitem. Důležité je i to, za jakého provozu se měřilo — obvykle za reprezentativního nebo nejnepříznivějšího stavu zdroje.",
        caution: "Limity a pravidla posuzování se mohou lišit podle zdroje; vždy vycházejte z povolení."
      }
    ]
  },
  {
    id: "pracovni",
    label: "Pracovní prostředí",
    lead: "U pracovního prostředí se výsledky vztahují k expozici zaměstnance. Protokol popisuje, kde, jak dlouho a za jakých podmínek se měřilo; hodnocení vychází z předpisů o ochraně zdraví při práci.",
    terms: [
      {
        id: "pel-npk",
        term: "PEL / NPK-P",
        plain: "Limity expozice chemickým látkám a prachu",
        summary:
          "PEL je přípustný expoziční limit (zpravidla průměr za osmihodinovou směnu). NPK-P je nejvyšší přípustná koncentrace, kterou nesmí krátkodobý (špičkový) výsledek překročit.",
        where:
          "V tabulce výsledků u každé látky nebo prachu: naměřená koncentrace, doba odběru a (často) odkaz na použitou hodnotu limitu. Samotný limit je v právním předpisu.",
        usage:
          "Výsledek se porovnává s PEL pro dlouhodobou expozici a s NPK-P pro špičky. Obě hodnoty se mohou lišit podle látky a frakce (např. celkový prach × respirabilní frakce).",
        caution: "Konkrétní hodnoty a znění limitů vždy ověřte v aktuálním předpisu."
      },
      {
        id: "dychaci-zona",
        term: "Dýchací zóna",
        plain: "Místo odběru vzorku u zaměstnance",
        summary:
          "Prostor v blízkosti úst a nosu pracovníka. Vzorek z dýchací zóny nejlépe odpovídá tomu, co zaměstnanec skutečně vdechuje.",
        where:
          "V popisu odběru: osobní odběr (vzorkovač u zaměstnance) nebo stacionární (v místě pracoviště) a jak dlouho se odebíralo.",
        usage:
          "Pro expoziční limity má větší váhu osobní odběr v dýchací zóně než stacionární měření. U stacionárního odběru je třeba posoudit, jak dobře zastupuje expozici zaměstnance.",
        caution: "Volba způsobu odběru závisí na látce, metodě a účelu měření."
      },
      {
        id: "kategorizace",
        term: "Kategorizace prací",
        plain: "Zařazení práce podle zdravotního rizika",
        summary:
          "Práce se zařazují do kategorií podle míry rizika pro zdraví zaměstnanců. Měření pracovního prostředí je jedním z podkladů pro zařazení.",
        where:
          "Protokol kategorii obvykle nestanoví. Najdete v něm výsledky podle pracovních míst; zařazení vychází z podkladů zaměstnavatele a rozhodnutí příslušného orgánu.",
        usage:
          "Výsledky měření, výpočty expozice a vyhodnocení jednotlivých faktorů (hluk, prach, chemické látky, zátěž teplem a další) vstupují do návrhu na zařazení. Zaměstnavatel pak zajišťuje ochranná opatření podle kategorie.",
        caution: "Zařazení do kategorií je upraveno předpisy; postup a rozhodování vždy potvrďte s příslušným orgánem."
      }
    ]
  }
];

export function ProtocolGuide() {
  const baseId = useId();
  const [active, setActive] = useState<TabId>("hluk");
  const [open, setOpen] = useState<Record<string, boolean>>({ laeq: true });

  const tab = TABS.find((t) => t.id === active) ?? TABS[0];
  const allOpen = tab.terms.every((t) => open[t.id]);

  function toggle(id: string) {
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function setAll(value: boolean) {
    setOpen((prev) => {
      const next = { ...prev };
      for (const t of tab.terms) next[t.id] = value;
      return next;
    });
  }

  return (
    <div className="nastroj-panel">
      <div className="nastroj-mode-tabs" role="tablist" aria-label="Oblast protokolu">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${baseId}-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`${baseId}-panel-${t.id}`}
            className={active === t.id ? "is-active" : undefined}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${tab.id}`}
        aria-labelledby={`${baseId}-tab-${tab.id}`}
        className="nastroj-guide-panel"
      >
        <div className="nastroj-guide-head">
          <p className="nastroj-guide-lead">{tab.lead}</p>
          <button type="button" className="nastroj-link-btn" onClick={() => setAll(!allOpen)}>
            {allOpen ? "Sbalit vše" : "Rozbalit vše"}
          </button>
        </div>

        <ul className="nastroj-glossary">
          {tab.terms.map((t) => {
            const isOpen = Boolean(open[t.id]);
            const bodyId = `${baseId}-${t.id}`;
            return (
              <li key={t.id} className={`nastroj-term${isOpen ? " is-open" : ""}`}>
                <h3 className="nastroj-term-heading">
                  <button
                    type="button"
                    className="nastroj-term-btn"
                    aria-expanded={isOpen}
                    aria-controls={bodyId}
                    onClick={() => toggle(t.id)}
                  >
                    <span className="nastroj-term-name">{t.term}</span>
                    <span className="nastroj-term-plain">{t.plain}</span>
                    <span className="nastroj-term-chevron" aria-hidden="true" />
                  </button>
                </h3>
                <div id={bodyId} className="nastroj-term-body" hidden={!isOpen}>
                  <p className="nastroj-term-summary">{t.summary}</p>
                  <dl className="nastroj-term-facts">
                    <div>
                      <dt>Kde to najdete v protokolu</dt>
                      <dd>{t.where}</dd>
                    </div>
                    <div>
                      <dt>K čemu to slouží při posouzení shody</dt>
                      <dd>{t.usage}</dd>
                    </div>
                  </dl>
                  {t.formula ? (
                    <p className="nastroj-eq" role="math">
                      {t.formula}
                    </p>
                  ) : null}
                  {t.id === "o2-reference" ? (
                    <p className="nastroj-term-link">
                      <Link href="/nastroje/prepocet-o2/">Přepočet na referenční O₂ →</Link>
                    </p>
                  ) : null}
                  {t.caution ? <p className="nastroj-term-caution">{t.caution}</p> : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <NastrojFormula
        title="Jak postupovat s protokolem"
        note="Výklad je zjednodušený. S výkladem konkrétního protokolu a podmínek povolení Vám poradíme."
      >
        <ol className="nastroj-steps">
          <li>
            Ověřte, <strong>co a kde</strong> se měřilo: provoz, měřicí místo, doba, provozní stav zdroje.
          </li>
          <li>
            Zkontrolujte <strong>jednotky a podmínky</strong>: suchý plyn, normální stav, referenční O₂, doba průměrování.
          </li>
          <li>
            Najděte <strong>limit</strong> v povolení, rozhodnutí nebo předpisu a porovnejte ho se stejně vztaženým výsledkem.
          </li>
          <li>
            Podívejte se na <strong>nejistotu</strong> a na to, jak se při závěru o shodě zohlednila.
          </li>
        </ol>
      </NastrojFormula>
    </div>
  );
}
