---
headingIds: {"Jak se mění rychlost plynu v průřezu potrubí":"kapitola-proc-nestaci-udaj-ze-stredu-potrubi"}
title: "Izokinetický odběr prachu ve výduchu"
slug: izokineticky-odber-prachu-ve-vyduchu
excerpt: "Jak rychlost odsávání vzorku ovlivní množství prachu na filtru a proč stejný výkon ventilátoru nezaručí stejné podmínky pro odběr v celém průřezu?"
author: NATURCHEM
status: published
publishedAt: '2027-04-14'
topic: Emise
topics: ["Technická knihovna"]
---

Při dvou odběrech za filtrem projde hubicí stejný objem plynu. Na jednom odběrovém filtru přesto zůstane víc prachu. Při hledání příčiny nás bude zajímat i údaj, který v prostém poměru hmotnosti prachu k objemu vzorku nevidíte: **jak rychle proudil plyn v potrubí právě v místě odběru**.

Plyn před hubicí může změnit směr velmi snadno. Větší částice mají větší setrvačnost a při náhlém vychýlení proudu pokračují část cesty původním směrem. Proto se při odběru prachu snažíme zachovat směr i rychlost místního proudu na vstupu do hubice. Takový odběr označujeme jako izokinetický.

## Tři různé vzorky ze stejného proudu

![Tři hubice v proudu zleva. Při pomalém sání se proudnice před vstupem rozbíhají, při shodě pokračují přímo a při rychlém sání se sbíhají.](/technicka-knihovna/odber.svg)

*Plyn proudí zleva doprava. Modré čáry vymezují proud plynu vstupující do hubice, oranžové body představují hrubší částice. Zleva pomalé, odpovídající a příliš rychlé sání.*

**Pomalé sání.** Část plynu, která mířila k otvoru, obtéká hubici zvenčí. Některé hrubší částice pokračují dovnitř. Na jednotku odebraného objemu se jich může zachytit příliš mnoho a zjištěná koncentrace vyjde vyšší.

**Shodné rychlosti.** Při správném natočení hubice se proud u vstupu nemusí výrazně rozšiřovat ani zužovat. Omezíme tím výběr částic podle jejich setrvačnosti.

**Rychlé sání.** Do otvoru přitéká plyn i ze stran. Hrubší částice z tohoto okolního proudu nemusí k otvoru zatočit, takže ve vzorku mohou chybět. U velmi jemných částic, které lépe sledují proudnice, bývá vliv menší.

Z pouhé odchylky rychlostí proto nelze zpětně určit univerzální opravu výsledku v procentech. Záleží i na rozdělení velikostí, hustotě a tvaru částic.

## Jaký průtok odpovídá hubici o průměru 6 mm

V modelovém bodě jsme zjistili rychlost 12 m/s. Vnitřní průměr otvoru je 0,006 m. Plocha kruhu vychází π × 0,006² / 4 ≈ 0,00002827 m². Vynásobením rychlostí získáme objemový průtok přímo na vstupu:

**12 × (π × 0,006² / 4) × 60 000 ≈ 20,36 l/min.**

Číslo 60 000 převádí metry krychlové za sekundu na litry za minutu. Jestliže v dalším bodě klesne rychlost na 8 m/s, stejnému otvoru odpovídá už jen **13,57 l/min**.

Obě hodnoty platí pro plyn v potrubí. Na plynoměru za chladičem se objem projeví jinak, zvlášť pokud se ze vzorku odstranila voda. K porovnání je třeba znát teplotu, absolutní tlak i vlhkost v obou místech. Princip ukazuje [výpočet vztažných podmínek](/poradna/vztazne-podminky-a-b-c-vypocet/).

## Jak se mění rychlost plynu v průřezu potrubí

Představme si profil o ploše 1 m² rozdělený pro názornost na tři nestejně velké oblasti. Rychlosti jsou průměry složky kolmé k průřezu v dané oblasti.

| Oblast | Plocha | Rychlost | Průtok |
| --- | ---: | ---: | ---: |
| U vnitřní stěny za kolenem | 0,20 m² | 6 m/s | 1,20 m³/s |
| Střed | 0,50 m² | 12 m/s | 6,00 m³/s |
| U vnější stěny | 0,30 m² | 14 m/s | 4,20 m³/s |

Součet dílčích průtoků je 11,40 m³/s, plošný průměr tedy 11,40 m/s. Jediný údaj ze středu by dal 12 m/s a prostý průměr tří rychlostí 10,67 m/s. Podobně může být v průřezu nerovnoměrně rozložen i prach. Tři oblasti zde vysvětlují výpočet, počet a polohu skutečných odběrových bodů určuje použitá metoda.

## Co vyřešit před objednáním nové filtrace

Do výkresu si nechte zakreslit poslední koleno, klapku, ventilátor, změny průřezu a polohu odběrových otvorů. Dostane se sonda do všech potřebných bodů? Zůstane kolem potrubí prostor pro její vysunutí? Jak se změní proudění při odstavení jedné větve? Pokud v navrženém místě plyn víří nebo se místně vrací, změna výkonu odběrového čerpadla tento problém nevyřeší.

Při přípravě [měření emisí](/sluzby/mereni-emisi/) s Vámi projdeme [umístění měřicího profilu](/poradna/merici-misto-na-vyduchu-proc-je-dulezite-uz-ve-fazi-projektu/) ještě před výrobou potrubí. Fyziku odběru a vliv velikosti částic podrobněji popisuje [technická příručka Environment Agency](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach).
