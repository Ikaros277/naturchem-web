---
title: "Rozptylová studie: rychlost a teplota spalin"
slug: rozptylova-studie-rychlost-teplota-vyduchu
excerpt: "Projektant zvětší průměr výduchu z 500 na 800 mm. Co se změní u sousedních domů, když výška komína i množství vypouštěné látky zůstanou stejné?"
author: NATURCHEM
status: published
publishedAt: '2027-02-05'
topic: Rozptylové studie
topics: ["Technická knihovna"]
---

Dodavatel vzduchotechniky navrhl širší koncovku na střeše haly. Má snížit tlakovou ztrátu. Projektant má k dispozici rozptylovou studii s původním výduchem a potřebuje vědět, zda její závěr může převzít i po změně. Výška výduchu nad terénem zůstala stejná, stejně jako emise v gramech za sekundu.

V technické zprávě bychom jako první hledali **skutečný průtok v ústí** a výkres koncovky. Právě zde začíná dráha vlečky, tedy proudu znečištěného vzduchu nebo spalin, který vítr postupně unáší od zdroje.

## Dvě koncovky při stejném průtoku

Uvažujme kruhové svislé vyústění bez překážek a průtok 7 200 m³/h při teplotě a tlaku na výstupu. Za sekundu tedy ústím projdou 2 m³ plynu. Střední výstupní rychlost v získáme vydělením průtoku Q volnou plochou S. Pro kruh platí S = πd²/4, kde d je vnitřní průměr.

| Varianta | Průměr d | Plocha S | Rychlost v |
| --- | ---: | ---: | ---: |
| Původní | 0,50 m | 0,196 m² | 10,19 m/s |
| Navržená | 0,80 m | 0,503 m² | 3,98 m/s |

Plocha se zvětšila 2,56krát. Plyn vystupuje přibližně **39 % původní rychlosti**. Při stejné hustotě a průtoku klesá ve stejném poměru také svislý tok hybnosti v jednoduchém modelu rovnoměrného proudění. Právě hybnost pomáhá proudu po opuštění ústí stoupat.

Tento poměr platí jen při zachování průtoku. Pokud se po úpravě změní pracovní bod ventilátoru, vyžádejte si od dodavatele nový údaj. U vyústění s hlavicí navíc potřebujete řez, ze kterého je patrné, zda plyn proudí vzhůru, do stran, nebo šikmo.

## Co se děje nad hranou komína

![Řez komínem. Zelená část znázorňuje výšku stavby, oranžová vzdálenost mezi ústím a osou stoupající vlečky.](/technicka-knihovna/vlecka.svg)

*V místě přerušované svislice tvoří stavební výška (zeleně) a převýšení osy vlečky (oranžově) dohromady efektivní výšku nad rovinou paty komína. Schéma není v měřítku.*

U horkých spalin přispívá ke stoupání také vztlak. Za jinak srovnatelných podmínek má teplejší plyn menší hustotu než okolní vzduch. Při zkoumání vlivu rekuperace nás proto zajímá, jak teplé spaliny *po průchodu výměníkem* skutečně dorazí k ústí. Údaj o teplotě ve spalovací komoře by převýšení popsal špatně.

Obdobně snadno vznikne chyba u průtoku. Kdyby se do výpočtu první varianty dostal místo skutečných 7 200 m³/h údaj 4 500 m³/h přepočtený na suchý normální stav, vyšla by rychlost jen 6,37 m/s. V potrubí přitom proudí teplý plyn včetně vodní páry. V protokolu proto hledejte průtok při provozních podmínkách. Rozdíl ukazujeme na [převodu mezi vztažnými podmínkami](/poradna/vztazne-podminky-a-b-c-vypocet/).

## Která varianta vyjde lépe u domu

Z poklesu rychlosti o 61 % nelze odvodit procentní změnu přízemní koncentrace. Záleží na směru a rychlosti větru, stabilitě atmosféry, výšce terénu i poloze posuzovaného místa. Na svahu může být okno domu téměř ve výšce ústí. V těsné blízkosti vyšší haly může proudění ovlivňovat úplav za budovou. Tady je na místě posoudit, zda zvolená metoda takové proudění dostatečně vystihne.

Pro rozhodnutí o koncovce má cenu porovnat obě varianty se stejnou meteorologií, shodnými emisemi a stejnou sítí výpočtových bodů. Vedle map se společnou stupnicí si vyžádejte **hodnoty pro konkrétní fasády a výšky oken**. Maximum v celé oblasti může po změně ležet jinde. Krátkodobé maximum a roční průměr porovnávejte odděleně.

K [rozptylové studii](/sluzby/rozptylove-studie/) nám můžete předat obě verze výkresu a parametry při běžném i nejvyšším současném zatížení. Pokud navazujete na starší posouzení, přiložte i jeho tabulku zdrojů. Rychle tak rozlišíme změnu projektu od pouhého rozdílu v zápisu jednotek.

Podrobnější popis výpočtu převýšení uvádí [metodická příručka SYMOS’97](https://www.mzp.gov.cz/system/files/2024-11/OOO-Priloha1_Metodicka_priruckaSYMOS97-20190708.pdf#page=30). Výběr metody a její použitelnost vysvětluje [ČHMÚ](https://www.chmi.cz/kvalita-ovzdusi/specializovana-pracoviste-kvality-ovzdusi/modelovani-kvality-ovzdusi/model-symos).
