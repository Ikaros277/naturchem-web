# Modelové situace průvodce NATURCHEM, 1. 1. 2027

Cílem je odlišit závěr podložený vstupy klienta od podmíněného doporučení a ukázat konkrétní další krok. Výchozí verze 18d70083. U 727 ze 4 902 cest v rozhodovacím stromu pro 1. leden byl krok totožný s obecným pravidlem. Jde o cesty včetně starších odkazů, nikoli o počet klientů. Po úpravě je počet takových shod nulový. Vliv na kvalitu a počet poptávek vyžaduje provozní data.

## Postup

V souboru scripts/verify_guide_screens.js je 45 příkladů napříč deseti oblastmi. Každý test porovnává cíl služby nebo postup bez nabídky se slovními znaky očekávaného doporučení. Celý strom testujeme také pro tři rozhodná data. Při zobrazení se mají zachovat konkrétní kroky k výzvě úřadu i k popsané práci. Pozitivní a negativní příklady jsou oddělené. Uvedené cesty jsou za znakem # na /nastroje/pruvodce/.

| Situace | Závěr auditu a ověřovaný výstup |
| --- | --- |
| Roční hlášení | Výpočet až po snížení nestačí. Rozlišit řádné přiznání a evidenci, pod a od hranice, samotný chov a další zařízení. |
| Emise a provoz | Z data protokolu neodvozovat další termín. U kotlů upřesnit příkon, palivo a souběh. U lakovny oddělit odsávání při nanášení, sušení a čištění. U IPPC řešit změnu celého provozu. Oddělit hlášení výsledku od hodnocení pracovních směn. |
| Pracovní prostředí | U broušení propojit materiál a nátěr s dobou práce, odsáváním a přenosem vibrací. Rozlišit překrývající se expozice, změnu směny, chybějící výsledky a povolený zkušební provoz stavby. |
| Hluk | Pro plánovaný zdroj uvést režimy a akustické údaje. U přerušovaného hluku nejdřív zaznamenat dobu výskytu. U hlasů v sousedním bytě nenabízet měření hygienického limitu. |
| Projekt a EIA | Kapacita, účel a poloha předcházejí zařazení. Rozlišit novou stavbu, změnu, podlimitní záměr a význam stanoviska k Natura 2000. U kategorie II doplnit alternativu podle § 6 odst. 3 včetně omezení. Samostatně vymezit jednotku výrobku u uhlíkové stopy. |
| Stavba | Při chybějících podmínkách nevybírat univerzální balíček měření. Rozlišit hluk u domů, pracovní expozici a požadavek na dokument ke kolaudaci. |
| Chemie | Neznámý součet diisokyanátů není důkaz výjimky. Odlišit dotaz na obsah, školení a měření. Při nesprávném bezpečnostním listu identifikovat výrobek u dodavatele. |
| Výzva úřadu | Předvolbu ISPOP u ČIŽP nahrazuje výběr podle požadovaného dokladu. Výzva ke hluku rozlišuje výpočet, okolí a pracoviště. |
| Souběh | U změny výroby připravit původní a budoucí stav. Při převzetí rozlišit provozovatele, chybějící doklady a termíny. |
| Nejasné zadání | Začít účelem. Zachovat možnost konzultace bez vnucené služby. |

## Zdroje a meze

České předpisy ve znění k 1. 1. 2027, identifikátory a období účinnosti viz [záznam porovnání](pruvodce-predpisy-2027.md) a [e-Sbírka](https://opendata.eselpoint.cz/datove-sady-esbirka/). Pro modely jsme použili zejména zákon 201/2012 Sb. § 6 odst. 7, § 15 odst. 8, § 17 odst. 3 a 4 a § 34, zákon 76/2002 Sb. § 16, zákon 258/2000 Sb. § 30 a § 37 až 38, zákon 283/2021 Sb. § 232 odst. 2 a zákon 100/2001 Sb. § 4, § 6 odst. 3 a 4 a § 8. U ročního hlášení za 2026 se testuje přechod do dubna 2027. Pro školení průmyslových a profesionálních uživatelů se od 24. 8. 2023 uplatní [položka 74 přílohy XVII REACH](https://eur-lex.europa.eu/eli/reg/2020/1149/oj/eng). Dále [EU ETS a ověřování](https://climate.ec.europa.eu/areas-action/carbon-markets/eu-emissions-trading-system-eu-ets/monitoring-reporting-and-verification_en) a [GHG Protocol](https://ghgprotocol.org/product-standard).

Testy rozhodování a překladů nepokrývají obsah konkrétního povolení, individuální výjimky, všechny technické normy ani nezávislou odbornou revizi každého čísla v navazujících kalkulátorech. Při nedostatku údajů se ověřuje další postup, nikoli splnění limitu.
