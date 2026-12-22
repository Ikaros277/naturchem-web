---
title: "TOC a VOC v bilanci lakovny"
slug: toc-voc-prepocet-bilance-lakovny
excerpt: "Kam v bilanci patří uhlík z protokolu? Na výsledku 40 mg C/m³ uvidíte, jak záměna jednotek ovlivní výpočet fugitivních emisí."
author: NATURCHEM
status: published
publishedAt: '2027-01-25'
topic: Emise
topics: ["Technická knihovna"]
---

Při roční uzávěrce lakovny se může stát, že podle bilance uniká do haly a okolí víc rozpouštědel než před rokem, ačkoli se nezměnila spotřeba barev ani odsávání. Než začnete hledat netěsnost v kabině, podívejte se na jednotku u hodnoty převzaté z měření. Je-li v protokolu uvedeno **mg C/m³**, udává výsledek hmotnost organicky vázaného uhlíku v metru krychlovém plynu.

## Jeden řádek protokolu, dvě různé hmotnosti

| Modelový údaj pro jeden výduch | Význam pro bilanci |
| --- | --- |
| TOC 40 mg C/m³ | Hmotnost organicky vázaného uhlíku v objemu plynu |
| Průtok 5 000 m³/h | Stejný stav plynu a stejný časový úsek jako u koncentrace |
| Hmotnostní tok 200 g C/h | 40 × 5 000 / 1 000, stále v uhlíku |
| Provoz 1 000 h za rok | Celková doba provozu podle evidence lakovny |

Pro jediný ustálený režim vychází 200 × 1 000 / 1 000 = **200 kg C za rok**. Pokud kabina střídá lakování, odvětrání a sušení s různými průtoky, použijte pro každý reprezentativní režim jeho tok a počet hodin. Prostým vynásobením průměrného průtoku průměrnou koncentrací by se vazba mezi oběma údaji ztratila.

Plamenoionizační detektor (FID) měří elektrický proud vznikající při ionizaci organických látek v plameni. Výsledek závisí na kalibraci a odezvě jednotlivých sloučenin. Ze souhrnného signálu nepoznáte, kolik připadá na ethanol a kolik na jiná rozpouštědla. U látek obsahujících kyslík se navíc odezva na jednotku uhlíku může lišit od odezvy kalibračního plynu.

## Kdy lze použít chemický vzorec

Představme si nejdřív samostatné odvětrání čistého ethanolu C₂H₆O. Jeden mol váží přibližně 46,07 g, z toho uhlík tvoří 24,02 g. Pokud už výsledek po zohlednění odezvy odpovídá skutečné hmotnosti uhlíku v ethanolu, pak 200 kg C představuje **200 × 46,07 / 24,02 ≈ 383,6 kg ethanolu**.

Poměr vychází z chemického složení látky. Jako kalibrační faktor přístroje ho použít nelze. U směsi byste potřebovali znát složení toho, co skutečně odchází výduchem. Údaje z bezpečnostního listu kapalné barvy mohou být pro tento účel zavádějící. Složky se odpařují různě rychle a část může odcházet jiným výduchem.

Pro přepočet podle [§ 12 odst. 4 vyhlášky č. 415/2012 Sb.](https://e-sbirka.gov.cz/sb/2012/415) se vychází ze složení měřených emisí. **Je-li neznámé, vydělí se údaj TOC hodnotou 0,8.** Pro naši modelovou směs tedy do výstupu O1 vstupuje 200 / 0,8 = **250 kg VOC**. Pokud už protokol obsahuje přepočtený tok VOC, znovu jej nedělte. U limitu vyjádřeného v mg C/m³ ponechte pro porovnání údaj v uhlíku.

## Kde se v bilanci objeví chybějících 50 kg

Podle přílohy č. 5 části IV téže vyhlášky můžeme fugitivní emise určit rozdílem. Uvažujme 1 000 kg nakoupených a použitých rozpouštědel (I1) a 200 kg znovu použitých po vlastní regeneraci (I2). V zařízení bylo odstraněno rozkladem 400 kg (O5), v odpadech odešlo 200 kg rozpouštědel (O6), k prodeji nešlo nic (O7). Dalších 50 kg po regeneraci zůstalo na příští období (O8).

**F = I1 − O1 − O5 − O6 − O7 − O8**

![Dvě stejně dlouhé úsečky celkových emisí. Po opravě výstupu výduchem se o 50 kg zmenší dopočtená fugitivní část.](/technicka-knihovna/bilance.svg)

*Modře O1, oranžově fugitivní část F. Nahoře záměna kg C za kg VOC, dole správný přepočet pro neznámé složení.*

| Bilance | O1 | F | F / (I1 + I2) |
| --- | ---: | ---: | ---: |
| Chybný přenos | 200 kg | 150 kg | 12,50 % |
| Po opravě | 250 kg | 100 kg | 8,33 % |

Součet O1 + F vyjde v obou řádcích 350 kg. **Kontrola pouze podle celkových emisí by chybu neodhalila.** Ve jmenovateli podílu je vstup 1 200 kg, zatímco spotřeba C = I1 − O8 činí 950 kg.

K uzávěrce si proto uložte výpočet O1 po výduších včetně původních jednotek. Pokud výsledek nesedí, při [měření emisí](/sluzby/mereni-emisi/) s Vámi projdeme režimy kabiny a návaznost na [provozní podklady lakovny](/poradna/lakovna-emise-voc-provozni-rad-mereni-a-povoleni-provozu/). Pro práci s jednotlivými položkami je užitečná také [metodika MŽP k bilancím rozpouštědel](https://mzp.gov.cz/system/files/2024-11/OOO-Metodika_bilance_VOC-20190715.pdf#page=8).
