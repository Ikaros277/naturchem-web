---
title: "Protihluková stěna: poloha, výška a útlum"
slug: protihlukova-stena-poloha-vyska-utlum
excerpt: "Čtyřmetrová stěna může zakrýt ventilátor při pohledu ze zahrady a ponechat ho v přímé viditelnosti z ložnice. Dvě polohy stěny porovnáme v řezu."
author: NATURCHEM
status: published
publishedAt: '2027-02-22'
topic: Hluk a vibrace
topics: ["Technická knihovna"]
---

V nabídce na protihlukovou stěnu je uvedeno Rw = 30 dB. U nejbližšího domu potřebujete snížit hluk ventilátoru o 6 dB. Znamená to dostatečnou rezervu?

| Co porovnáváme | Co hodnota popisuje |
| --- | --- |
| Vážená vzduchová neprůzvučnost Rw | Jak dobře posuzovaná konstrukce brání průchodu zvuku skrz ni. Jde o jednočíselné hodnocení z hodnot v kmitočtových pásmech. |
| Vložný útlum v konkrétním místě | Rozdíl hladin bez stěny a se stěnou při srovnatelném provozu a podmínkách šíření. Zahrnuje i cesty kolem překážky. |

Zvuk z ventilátoru se k domu dostává také přes horní hranu a kolem obou konců. Jakmile tyto cesty převáží, další zvýšení neprůzvučnosti panelu může u okna přinést zanedbatelnou změnu. Užitečnější bývá otevřít výkres a zakreslit do něj výšky všech posuzovaných oken.

## Přízemí a druhé patro ve stejném řezu

Zdroj umístíme do výšky 1,5 m. Dům stojí 40 m od něj na rovném terénu. Přízemní okno posuzujeme ve výšce 1,5 m, okno ve druhém patře v 7,5 m. Máme místo pro čtyřmetrovou stěnu buď 5 m od ventilátoru, nebo uprostřed pozemku.

![V horním řezu stěna u ventilátoru přeruší spojnici k oběma oknům. V dolním řezu spojnice k hornímu oknu prochází nad stěnou.](/technicka-knihovna/stena.svg)

*Oranžová čára spojuje zdroj s horním oknem, modrá s přízemím. Zeleně je stěna v obou uvažovaných polohách. Výšky jsou pro čitelnost zvětšené.*

Přímá spojnice k hornímu oknu stoupá o 6 m na 40 m délky. Ve vzdálenosti 5 m proto leží ve výšce 1,5 + 6 × 5 / 40 = **2,25 m**. Stěna ji převyšuje o 1,75 m. Ve vzdálenosti 20 m už je spojnice ve výšce **4,5 m**. Půl metru nad hranou zůstává volný výhled na zdroj.

## O kolik se zvuku prodlouží cesta

Pro přízemí obě stěny přímou cestu přeruší. Rozdíl mezi nimi ukáže dráhový rozdíl δ. Sečteme vzdálenost od zdroje k horní hraně a od hrany k oknu. Od součtu odečteme délku přímé spojnice.

Pro bližší polohu vyjde δ = √(5² + 2,5²) + √(35² + 2,5²) − 40 ≈ **0,679 m**. Uprostřed jsou obě části dráhy stejně dlouhé: 2 × √(20² + 2,5²) − 40 ≈ **0,311 m**.

| Poloha stěny | Přízemí: δ | Druhé patro: δ při zastínění |
| --- | ---: | ---: |
| 5 m od zdroje | 0,679 m | 0,317 m |
| 20 m od zdroje | 0,311 m | Přímá cesta je volná |

Ve druhém řádku pro horní okno by šlo matematicky také sečíst dvě vzdálenosti přes hranu. Výsledek by však popisoval obcházku, kterou zvuk pro cestu k oknu vůbec nepotřebuje.

Účinek ohybu souvisí s poměrem dráhového rozdílu k vlnové délce. Při zvolené rychlosti zvuku 340 m/s vychází pro 125 Hz délka vlny 2,72 m, pro 1 000 Hz jen 0,34 m. Rozdíl 0,679 m tak odpovídá čtvrtině vlny v prvním pásmu a téměř dvěma vlnám ve druhém. Hluboký tón ventilátoru proto může zůstat dobře slyšitelný i za stěnou, která výrazně potlačila vyšší kmitočty.

## Má význam druhá stěna?

Ponechme první stěnu 5 m od ventilátoru a uvažujme znovu přízemí. Spojnice od její horní hrany k oknu je ve vzdálenosti 20 m od zdroje ještě **2,93 m** nad terénem. Druhá překážka vysoká 2 m zůstane pod ní. Čtyřmetrová už do této cesty zasáhne. Při více hranách se posuzuje společná dráha; součet dvou samostatných útlumů by účinek zkreslil.

V půdorysu zkontrolujte také příjezdovou bránu a konce panelů. Krátká stěna může při pohledu z boku ponechat volnou cestu k části fasády. Odraz od protější haly zase může přivést zvuk z jiného směru.

Pro první srovnání poloh poslouží [orientační model šíření hluku](/nastroje/utlum-hluku-vzdalenost/). Před objednáním konstrukce si od výrobce zařízení vyžádejte hladiny akustického výkonu po pásmech a provozní režim, pro který je uvádí. V [hlukové studii](/sluzby/hlukove-studie/) pak porovnáme varianty u jednotlivých oken včetně vlivu dalších zdrojů.

K fyzice šíření doporučujeme [příručku FHWA o protihlukových stěnách](https://rosap.ntl.bts.gov/view/dot/38373/dot_38373_DS1.pdf#page=46). Jednočíselné hodnocení neprůzvučnosti popisuje [ISO 717-1](https://www.iso.org/standard/77435.html).
