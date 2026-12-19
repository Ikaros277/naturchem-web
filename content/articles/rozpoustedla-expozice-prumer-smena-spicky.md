---
title: "Rozpouštědla: průměr za směnu a špičky"
slug: rozpoustedla-expozice-prumer-smena-spicky
excerpt: "Při čištění pistole trvá zvýšená expozice jen čtvrt hodiny. Co o ní prozradí osobní vzorek za celou směnu a kdy potřebujete kratší odběr?"
author: NATURCHEM
status: published
publishedAt: '2027-03-22'
topic: Pracovní prostředí
topics: ["Technická knihovna"]
---

Na konci směny lakýrník odpojí pistoli, propláchne ji a přelije zbytek čističe do nádoby. V tu chvíli může mít obličej mnohem blíž otevřené nádobě než při stříkání k lakovanému dílu. Pokud už někdo vypnul odsávání, podmínky se během několika minut zásadně změnily.

Při čtení protokolu proto stojí za to položit si dvě otázky: **Probíhal odběr ještě při čištění? A máme pro tuto práci samostatný výsledek?** Celosměnový vzorek může čištění zahrnovat, aniž bychom z něj dovedli určit koncentraci právě v poslední čtvrthodině.

## Osm hodin na časové ose

![Stupňový graf směny od 6 do 14 hodin. Po půlhodině míchání následuje dlouhá aplikace, pomocné práce a vysoká úzká špička při čištění.](/technicka-knihovna/smena.svg)

*Šířka odpovídá době práce, výška průměrné koncentraci jedné modelové látky. Pod grafem je modře vyznačen celý osobní odběr a oranžově samostatné měření při čištění.*

| Čas | Činnost | Minuty | Průměr (mg/m³) |
| --- | --- | ---: | ---: |
| 6.00–6.30 | Míchání | 30 | 80 |
| 6.30–13.00 | Aplikace | 390 | 30 |
| 13.00–13.45 | Pomocné práce | 45 | 10 |
| 13.45–14.00 | Čištění pistole | 15 | 240 |

Jde o zjednodušený model čtyř úseků, pro které známe samostatné výsledky. Každou koncentraci vynásobíme délkou příslušného úseku. Součet vydělíme celkovou dobou:

**(30 × 80 + 390 × 30 + 45 × 10 + 15 × 240) / 480 = 37,81 mg/m³** po zaokrouhlení.

Prostý průměr čtyř hodnot by byl 90 mg/m³. Přisoudil by stejnou váhu čtvrthodině čištění a šesti a půl hodinám aplikace. V grafu je příspěvek každé operace úměrný ploše pod křivkou.

Jak velký rozdíl může způsobit uzavřená myčka? Uvažujme, že by při následném ověření vyšel po dobu čištění průměr 40 místo 240 mg/m³ a ostatní úseky se nezměnily. Směnový výsledek poklesne o (240 − 40) × 15 / 480 = 6,25 mg/m³ na **31,56 mg/m³**. Účinek na krátkou operaci by byl výraznější, než naznačuje porovnání dvou směnových průměrů. Skutečný přínos konkrétní myčky je potřeba změřit.

## Kterou hodnotu porovnat s limitem

Pro české pracoviště vycházíme z [§ 9 a přílohy č. 2 nařízení vlády č. 361/2007 Sb.](https://e-sbirka.gov.cz/sb/2007/361). Přípustný expoziční limit (PEL) se vztahuje k časově váženému průměru za směnu. Pro nejvyšší přípustnou koncentraci (NPK-P) se posuzuje průměr za dobu nejvýše 15 minut, pokud příloha č. 2 část A neurčí jinak.

V osmihodinové směně připouští § 9 nejvýše čtyři takové patnáctiminutové úseky nad PEL do výše NPK-P, s odstupem alespoň hodiny. Současně musí vyhovět průměr za směnu. Prodloužená směna vyžaduje samostatné posouzení. U směsi je třeba znát jednotlivé složky a zohlednit jejich možné společné působení. Bez identity látky z naší tabulky nelze vyslovit závěr o splnění limitu.

V bezpečnostním listu také můžete najít **DNEL**, odvozenou úroveň expozice bez účinku používanou při hodnocení rizika podle [REACH, příloha I](https://eur-lex.europa.eu/eli/reg/2006/1907/oj/ces). U každé hodnoty ověřte, pro koho platí, jakou cestou látka vstupuje do těla a jak dlouho působí. Dlouhodobá inhalační hodnota pro pracovníky neřeší krátký kontakt rukou s čističem a nenahrazuje českou NPK-P.

## Když čidlo u linky ukazuje nízké hodnoty

Snímač u dveří může být v proudu přiváděného vzduchu. Osobní odběr v dýchací zóně sleduje pracovníka i při předklonu nad nádobou. Rychlý detektor pomůže najít okamžik úniku, ale může reagovat na více rozpouštědel současně. Jeho okamžitou špičku proto nelze zaměnit za laboratorní výsledek pro jednu látku za patnáct minut.

Pokud se potíže opakují při úklidu, zaznamenejte časy čištění, otevření nádoby a vypnutí odsávání. S technologem prověřte uzavření nádoby a účinnost záchytu přímo u zdroje. Při [měření pracovního prostředí](/sluzby/pracovni-prostredi/) pak naplánujeme odběry tak, aby zachytily i krátkou operaci. Pro porovnání před změnou a po ní potřebujeme srovnatelnou náplň práce, údaje o větrání a výsledky včetně nejistoty měření.
