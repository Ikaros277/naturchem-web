---
title: Spotřeba plynu v MWh a výpočet emisí
slug: spotreba-plynu-mwh-a-vypocet-emisi
excerpt: >-
  Jak zkontrolovat období, jednotku a energetickou bázi fakturovaného plynu před
  použitím emisního faktoru.
author: NATURCHEM
status: published
publishedAt: '2027-03-19'
topic: Emise
topics: ["Provozní praxe pro ekology"]
---

Z faktury za plyn lze získat spotřebu za odběrné místo. Pro výpočet emisí je potřeba vědět, kolik paliva přísluší posuzovanému zdroji a jakou jednotku požaduje zvolený emisní faktor. MWh na faktuře a GJ v metodice mohou mít i odlišný základ: spalné teplo, nebo výhřevnost.

## Co vyčíst z faktury

[ERÚ vysvětluje](https://eru.gov.cz/jak-se-orientovat-v-radnem-vyuctovani-za-plyn), proč se objem plynu z měřidla přepočítává na energii pro vyúčtování. Pro evidenci si z dokladu opište odběrné místo, období a odebranou energii. Je-li k dispozici objem a způsob přepočtu, uchovejte také tyto údaje. Zúčtovací období od března do února před použitím rozdělte podle podkladů ke skutečným odečtům nebo jinému doloženému rozpisu. Záloha není doklad o odebrané energii.

Prověřte, co všechno je za měřidlem. Jestliže jeden plynoměr napájí kotelnu a technologickou pec, celkovou spotřebu nemůžete bez podkladu přidělit každému zařízení zvlášť. Pomohou podružná měřidla nebo doložený způsob rozdělení, pokud je pro daný účel přípustný. U společného měřidla zohledněte také [příkony a povolené podmínky plynové kotelny](/poradna/plynova-kotelna-03-50-mw-nox-co-mereni-povoleni/), aby přiřazení údajů odpovídalo jednotlivým zdrojům.

Pro uzávěrku si zapište, které faktury představují navazující období a který odečet provádí přímo provoz. Když například dodavatel po ročním vyúčtování opraví odhad spotřeby, uchovejte obě verze a poznamenejte rozdíl v roční evidenci. Výpočet pak lze reprodukovat bez přístupu k cenám nebo platebním údajům.

## Převod na stejnou energetickou bázi

Pokud dodavatel uvedl spotřebu ve spalném teple, po přepočtu **1 MWh = 3,6 GJ** máte stále údaj ve spalném teple. Spalné teplo zahrnuje i teplo získatelné kondenzací vodní páry ze spalin; výhřevnost tuto část nezahrnuje. Vyžaduje-li faktor GJ z výhřevnosti a odběr máte ze spalného tepla, použijte doložený poměr výhřevnosti ke spalnému teplu pro daný plyn a podklady. Faktor v kg na jednotku objemu paliva naopak vyžaduje objem v podmínkách uvedených v jeho zdroji.

| Modelový předpoklad | Výpočet |
| --- | ---: |
| 120 MWh na bázi spalného tepla | 120 × 3,6 = 432 GJ na téže bázi |
| Fiktivní poměr výhřevnosti ke spalnému teplu 0,90 | 432 × 0,90 = 388,8 GJ na bázi výhřevnosti |
| Fiktivní faktor 0,05 kg/GJ na bázi výhřevnosti | 388,8 × 0,05 = 19,44 kg |

Model ukazuje soulad jednotek. Poměr **0,90** ani faktor **0,05** nejsou hodnoty pro skutečné hlášení nebo doporučené konstanty. Do výpočtu použijte příslušný a zdokumentovaný vstup. Zdroje faktorů se liší podle účelu a druhu zdroje, například stanovení množství znečišťující látky a [inventura skleníkových plynů](/sluzby/ghg-overovani/) nejsou stejná úloha.

[Předpis pro zjišťování úrovně znečišťování](https://e-sbirka.gov.cz/sb/2012/415?odkazId=207509561) a [sdělení MŽP k faktorům](https://mzp.gov.cz/system/files/2025-12/OOO-Sdeleni_emisni_faktory-20251217.pdf) pomohou prověřit, zda je daný faktor použitelný. Při [posouzení podkladů k emisím](/sluzby/mereni-emisi/) nám pošlete druh zdroje, účel výpočtu a soupis měřidel. Do první zprávy kvůli porovnání jednotek nepotřebujeme fakturované ceny.
