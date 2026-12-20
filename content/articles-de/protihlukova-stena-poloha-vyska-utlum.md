---
title: 'Lärmschutzwand: Lage, Höhe und Wirkung'
slug: protihlukova-stena-poloha-vyska-utlum
excerpt: "Eine vier Meter hohe Wand verdeckt den Ventilator vom Garten aus, vom Schlafzimmer bleibt er sichtbar. Zwei Wandpositionen im Schnitt."
author: NATURCHEM
status: published
publishedAt: '2027-02-22'
topic: Hluk a vibrace
topics:
  - Technická knihovna
---

*Geltungsbereich: Tschechien.*

Im Angebot für eine Lärmschutzwand steht Rw = 30 dB. Am nächsten Wohnhaus soll der Lüfter um 6 dB leiser zu hören sein. Wie viel Reserve bleibt da?

| Kenngröße | Aussage |
| --- | --- |
| Bewertetes Schalldämm-Maß Rw | Wie gut das Bauteil den Schalldurchgang mindert. Der Einzahlwert beruht auf den Werten in einzelnen Frequenzbändern. |
| Einfügungsdämpfung an einem bestimmten Ort | Differenz der Schallpegel ohne und mit Wand bei vergleichbarem Betrieb und vergleichbaren Ausbreitungsbedingungen. Dabei zählen auch Wege um das Hindernis herum. |

Der Schall des Lüfters gelangt auch über die Oberkante und um beide Enden der Wand zum Haus. Überwiegen diese Wege, bringt eine bessere Schalldämmung der Elemente am Fenster womöglich kaum noch etwas. Zeichnen Sie zunächst die Höhen aller zu untersuchenden Fenster in einen Gebäudeschnitt ein.

## Erdgeschoss und zweites Obergeschoss im selben Schnitt

Die Quelle liegt in 1,5 m Höhe. Das Haus steht auf ebenem Gelände 40 m entfernt. Das Fenster im Erdgeschoss betrachten wir in 1,5 m Höhe, das im zweiten Obergeschoss in 7,5 m Höhe. Für die vier Meter hohe Wand kommen zwei Standorte infrage: 5 m vom Lüfter entfernt oder auf halber Strecke zum Haus.

![Im oberen Schnitt unterbricht die Wand am Lüfter beide Sichtlinien. Im unteren Schnitt verläuft die Sichtlinie zum oberen Fenster über der Wand.](/technicka-knihovna/stena.svg)

*Orange zeigt die Verbindung zum oberen Fenster, Blau die zum Erdgeschoss. Grün markiert die beiden möglichen Wandpositionen. Die Höhen sind zur besseren Lesbarkeit überhöht dargestellt.*

Die Verbindung zum oberen Fenster steigt um 6 m auf einer Strecke von 40 m an. In 5 m Entfernung liegt sie bei 1,5 + 6 × 5 / 40 = **2,25 m**. Die Wand überragt sie um 1,75 m. In 20 m Entfernung verläuft die Sichtlinie bereits in **4,5 m** Höhe und damit einen halben Meter über der Oberkante.

## Umweg über die Oberkante

Zum Erdgeschoss unterbrechen beide Wandpositionen den direkten Schallweg. Für den Vergleich berechnen wir den Schallwegunterschied δ. Dazu addieren wir die Strecke von der Quelle zur Oberkante und die Strecke von dort zum Fenster. Davon ziehen wir die direkte Entfernung ab.

Für die nähere Position ergibt sich δ = √(5² + 2,5²) + √(35² + 2,5²) − 40 ≈ **0,679 m**. In der Mitte sind beide Teilstrecken gleich lang: 2 × √(20² + 2,5²) − 40 ≈ **0,311 m**.

| Wandposition | Erdgeschoss: δ | Zweites Obergeschoss: δ bei Abschirmung |
| --- | ---: | ---: |
| 5 m von der Quelle | 0,679 m | 0,317 m |
| 20 m von der Quelle | 0,311 m | Direkter Schallweg frei |

Auch für das obere Fenster in der zweiten Zeile könnte man die beiden Strecken über die Kante addieren. Das Ergebnis würde jedoch einen Umweg beschreiben, den der Schall zum Fenster gar nicht nehmen muss.

Die Beugung hängt vom Verhältnis des Schallwegunterschieds zur Wellenlänge ab. Bei einer angenommenen Schallgeschwindigkeit von 340 m/s beträgt die Wellenlänge bei 125 Hz noch 2,72 m, bei 1 000 Hz nur 0,34 m. Ein Unterschied von 0,679 m entspricht im ersten Frequenzband einer Viertelwelle und im zweiten fast zwei Wellenlängen. Ein tiefer Lüfterton kann hinter der Wand noch gut hörbar sein, obwohl sie höhere Frequenzen stark dämpft.

## Was bringt eine zweite Wand?

Die erste Wand bleibt 5 m vom Lüfter entfernt. Wir betrachten wieder das Erdgeschoss. In 20 m Abstand von der Quelle verläuft die Verbindung von der Oberkante zum Fenster noch **2,93 m** über dem Boden. Eine zweite Wand mit 2 m Höhe bleibt darunter. Eine vier Meter hohe Wand unterbricht diesen Weg. Bei mehreren Kanten ist der gemeinsame Schallweg maßgeblich. Eine Addition der einzelnen Dämpfungswerte würde die Wirkung verfälschen.

Prüfen Sie im Grundriss auch das Einfahrtstor und die Wandenden. An einer kurzen Wand kann der Schall seitlich ungehindert zu einem Teil der Fassade gelangen. Reflexionen an einer gegenüberliegenden Halle können aus einer anderen Richtung hinzukommen.

Für einen ersten Vergleich der Standorte eignet sich unser [vereinfachtes Schallausbreitungsmodell](/de/nastroje/utlum-hluku-vzdalenost/). Fragen Sie vor der Bestellung der Wand beim Gerätehersteller nach den Schallleistungspegeln je Frequenzband und dem zugehörigen Betriebszustand. In einer [Schallimmissionsprognose](/de/sluzby/hlukove-studie/) vergleichen wir die Varianten an den einzelnen Fenstern und berücksichtigen weitere Quellen.

Die Physik der Schallausbreitung erläutert das [FHWA-Handbuch zu Lärmschutzwänden](https://rosap.ntl.bts.gov/view/dot/38373/dot_38373_DS1.pdf#page=46). [ISO 717-1](https://www.iso.org/standard/77435.html) beschreibt die Einzahlbewertung der Luftschalldämmung.

[Ihre Anfrage an NATURCHEM](/de/kontakt/#poptavkovy-formular)
