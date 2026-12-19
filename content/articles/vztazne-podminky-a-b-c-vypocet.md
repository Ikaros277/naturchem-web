---
title: "Vztažné podmínky A, B a C: přepočet emisí"
slug: vztazne-podminky-a-b-c-vypocet
excerpt: "Ve výduchu naměříme 120 mg/m³. V protokolu stojí 209,29 mg/m³. Na jednom příkladu ukážeme, které údaje patří k sobě a jak z nich ověřit hmotnostní tok."
author: NATURCHEM
status: published
publishedAt: '2027-01-08'
topic: Emise
topics: ["Technická knihovna"]
---

| Výduch 1, stejný interval | Provozní údaj | Výsledek na suchý plyn za normálních podmínek |
| --- | ---: | ---: |
| Koncentrace | 120,00 mg/m³ | 209,29 mg/m³ |
| Objemový průtok | 5 000,00 m³/h | 2 866,84 m³/h |

Které číslo byste předali podnikovému ekologovi? **Obě, včetně záhlaví.** Pro srovnání s limitem potřebuje koncentraci ve stavu předepsaném pro daný zdroj. Pro výpočet množství látky za hodinu může v tomto modelovém protokolu použít kterýkoli sloupec, pokud v něm zůstane i při výběru průtoku.

## Proč záleží na tom, jaký metr krychlový počítáme

Představte si uzavřený válec s pohyblivým pístem. Zahřátý plyn při stejném tlaku píst posune. Stejné množství znečišťující látky se rozloží do většího objemu, takže v jednom metru krychlovém najdeme méně miligramů. Na výduchu se totéž může stát po změně teploty sušení. Nižší naměřená koncentrace pak vůbec nevypovídá o účinnosti filtru.

Převod na společnou teplotu a tlak umožňuje oba provozní stavy srovnat. Další rozdíl působí vodní pára. Pokud například sušárnou projde vlhčí materiál, může objem odpadního plynu vzrůst právě o vodu odpařenou z výrobku.

V příloze č. 8 části I bodě 1 [vyhlášky č. 415/2012 Sb.](https://e-sbirka.gov.cz/sb/2012/415) rozlišují písmena u emisních limitů tyto případy:

- **A** – objem suchého plynu při 0 °C a absolutním tlaku 101,325 kPa.
- **B** – stejné teplotní a tlakové podmínky, ovšem s vodní párou započtenou do objemu.
- **C** – podmínky obvyklého provozu zdroje.

U A i B může být navíc předepsán referenční obsah určité složky, typicky kyslíku. V povolení proto čtěte i poznámky pod tabulkou. Samotné označení „normální m³“ ještě neříká, jak autor naložil s vlhkostí.

## Od provozního údaje k suchému plynu

Uvažujme ustálený výduch při obvyklém provozu. Plyn má **150 °C, absolutní tlak 100 kPa a 10 % objemových vodní páry**. Znečišťující látka se při přepočtu neztrácí. Pro ideální plyn platí pV = nRT, tedy při zachování látkového množství je objem přímo úměrný teplotě v kelvinech a nepřímo úměrný tlaku.

Poměr nového objemu k původnímu pro vlhký plyn vychází:

**k(B) = (100 / 101,325) × (273,15 / 423,15) ≈ 0,637075.**

Pro suchý plyn zbývá 90 % objemu: k(A) = k(B) × 0,90 ≈ 0,573367. Jde o výpočetní základ. Plyn v potrubí kvůli tomu fyzicky nechladíme na nulu. Do vzorce patří objemový podíl páry ve vlhkém plynu, nikoli relativní vlhkost vzduchu z vlhkoměru.

Průtok násobíme faktorem k, koncentraci jím dělíme. Výsledky před případnou korekcí na kyslík:

![Dva sloupcové grafy: při přechodu z C na B a A průtok klesá a koncentrace roste.](/technicka-knihovna/stavy.svg)

*Vlevo průtok, vpravo koncentrace. V obou grafech postupně C (modrá), B (zelená) a A (oranžová). Každý graf má vlastní stupnici od nuly.*

| Stav | Průtok (m³/h) | Koncentrace (mg/m³) | Tok (g/h) |
| --- | ---: | ---: | ---: |
| C | 5 000,00 | 120,00 | 600 |
| B | 3 185,37 | 188,36 | 600 |
| A | 2 866,84 | 209,29 | 600 |

Tok počítáme před zaokrouhlením. Zkřížením poslední koncentrace s prvním průtokem bychom vykázali přibližně **1 046 g/h místo 600 g/h**. Takovou chybu odhalíte i bez znalosti teploty: součin odpovídajících údajů musí po pouhé změně objemové základny zůstat stejný.

## Kyslík jako ukazatel zředění

Přisávání vzduchu přivede do spalin další kyslík. I po přepočtu na suchý normální objem zůstávají spaliny naředěné. Pokud platná podmínka vyžaduje přepočet například z 8,5 % O₂ v suchých spalinách na 3 % O₂, při použití vztahu s hodnotou 21 vyjde faktor (21 − 3) / (21 − 8,5) = 1,44. Koncentrace pro toto srovnání činí **301,38 mg/m³**. Tři procenta zde slouží pouze jako příklad.

Pro skutečný hmotnostní tok dál použijte dvojici před kyslíkovou korekcí. Pokud máte pouze výsledek vztažený na referenční kyslík, vyžádejte si také původní údaje ze stejného intervalu. Přepočet si můžete ověřit v [emisní kalkulačce](/nastroje/prepocet-o2/).

Při [měření emisí](/sluzby/mereni-emisi/) vycházíme z konkrétního povolení a podmínek zdroje. Fyzikální základ převodů včetně vztahu mezi průtokem a koncentrací popisuje také [technická příručka Environment Agency](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach).
