---
title: TOC und VOC in der Lackierereibilanz
slug: toc-voc-prepocet-bilance-lakovny
excerpt: "Wie gehen 40 mg C/m³ in die Lösemittelbilanz ein? Ein Rechenbeispiel zeigt, wie eine Verwechslung der Einheiten die diffusen Emissionen verändert."
author: NATURCHEM
status: published
publishedAt: '2027-01-25'
topic: Emise
topics:
  - Technická knihovna
---

*Geltungsbereich: Tschechien.*

Beim Jahresabschluss einer Lackiererei kann die Bilanz höhere Lösemittelverluste in die Halle und ins Freie ausweisen als im Vorjahr, obwohl Lackverbrauch und Absaugung unverändert sind. Bevor Sie nach einer undichten Stelle an der Kabine suchen, prüfen Sie die Einheit des übernommenen Messwerts. Achten Sie auf den Buchstaben **C**.

## Kohlenstoffmasse und Lösemittelmasse im Messbericht

| Beispiel für einen Auslass | Bedeutung für die Bilanz |
| --- | --- |
| TOC 40 mg C/m³ | Masse des organisch gebundenen Kohlenstoffs je Gasvolumen |
| Volumenstrom 5 000 m³/h | Gleicher Gaszustand und Zeitraum wie bei der Konzentration |
| Massenstrom 200 g C/h | 40 × 5 000 / 1 000, weiterhin als Kohlenstoff |
| Betrieb 1 000 h pro Jahr | Betriebsstunden laut Aufzeichnungen der Lackiererei, nicht die Probenahmedauer |

Für einen konstanten Betriebszustand ergeben sich 200 × 1 000 / 1 000 = **200 kg C pro Jahr**. Wechseln sich Lackieren, Ablüften und Trocknen bei unterschiedlichen Volumenströmen ab, rechnen Sie für jeden repräsentativen Zustand mit seinem Massenstrom und seinen Betriebsstunden. Bei der Multiplikation der beiden Mittelwerte ginge der Zusammenhang zwischen Volumenstrom und Konzentration verloren.

Ein Flammenionisationsdetektor (FID) misst den elektrischen Strom, der bei der Ionisation organischer Verbindungen in einer Flamme entsteht. Das Ergebnis hängt von der Kalibrierung und dem Ansprechverhalten für die einzelnen Verbindungen ab. Das Summensignal zeigt nicht, welcher Anteil auf Ethanol und welcher auf andere Lösemittel entfällt. Bei sauerstoffhaltigen Verbindungen kann das Signal je Kohlenstoffmasse zudem von dem des Kalibriergases abweichen.

## Wann sich die Summenformel verwenden lässt

Betrachten wir eine getrennte Absaugung von reinem Ethanol, C₂H₆O. Ein Mol wiegt etwa 46,07 g, davon entfallen 24,02 g auf Kohlenstoff. Entspricht das Messergebnis nach Berücksichtigung des Ansprechverhaltens der tatsächlichen Kohlenstoffmasse im Ethanol, ergeben 200 kg C **200 × 46,07 / 24,02 ≈ 383,6 kg Ethanol**.

Dieses Massenverhältnis ergibt sich aus der chemischen Zusammensetzung. Es ist kein Kalibrierfaktor des Geräts. Bei einem Gemisch müssten Sie die Zusammensetzung am Auslass kennen. Das Sicherheitsdatenblatt des flüssigen Lacks kann hier irreführen. Die Bestandteile verdunsten unterschiedlich schnell und gelangen teilweise über andere Auslässe ins Freie.

Für die Umrechnung nach [§ 12 Abs. 4 der tschechischen Verordnung Nr. 415/2012 Slg.](https://e-sbirka.gov.cz/sb/2012/415) zählt die Zusammensetzung der gemessenen Emissionen. **Ist sie unbekannt, wird der TOC-Wert durch 0,8 geteilt.** Für unser Gemisch ergibt sich als Austrag O1 somit 200 / 0,8 = **250 kg VOC**. Ein bereits umgerechneter VOC-Massenstrom wird nicht erneut geteilt. Für den Vergleich mit einem Grenzwert in mg C/m³ verwenden Sie den Kohlenstoffwert.

## Wo die fehlenden 50 kg in der Bilanz auftauchen

Nach Anhang 5 Teil IV derselben Verordnung lassen sich diffuse Emissionen als Differenz ermitteln. Die Lackiererei hat im Beispiel 1 000 kg Lösemittel gekauft und eingesetzt (I1) und 200 kg nach eigener Rückgewinnung erneut verwendet (I2). In der Anlage wurden 400 kg abgebaut (O5), 200 kg gelangten in den Abfall (O6), verkauft wurde nichts (O7). Weitere 50 kg blieben nach der Rückgewinnung für den nächsten Zeitraum auf Lager (O8).

**F = I1 − O1 − O5 − O6 − O7 − O8**

![Zwei gleich lange Balken zeigen die Gesamtemissionen. Nach Korrektur des Auslasswerts sinken die berechneten diffusen Emissionen um 50 kg.](/technicka-knihovna/bilance.svg)

*Blau: O1. Orange: diffuse Emissionen F. Oben wurden kg C als kg VOC übernommen, unten ist die Umrechnung bei unbekannter Zusammensetzung berücksichtigt.*

| Bilanz | O1 | F | F / (I1 + I2) |
| --- | ---: | ---: | ---: |
| Falsche Übernahme | 200 kg | 150 kg | 12,50 % |
| Nach Korrektur | 250 kg | 100 kg | 8,33 % |

O1 + F beträgt in beiden Zeilen 350 kg. **Bei einer reinen Kontrolle der Gesamtemissionen bliebe der Fehler unentdeckt.** Im Nenner steht der Einsatz von 1 200 kg. Der Verbrauch C = I1 − O8 beträgt dagegen 950 kg.

Bewahren Sie für jeden Auslass die Berechnung von O1 mit den ursprünglichen Einheiten auf. Bei Unstimmigkeiten prüfen wir im Rahmen der [Emissionsmessung](/de/sluzby/mereni-emisi/) mit Ihnen die Betriebszustände der Kabine und den Abgleich mit den [Betriebsunterlagen der Lackiererei](/de/poradna/lakovna-emise-voc-provozni-rad-mereni-a-povoleni-provozu/). Die [Anleitung des tschechischen Umweltministeriums zur Lösemittelbilanz](https://mzp.gov.cz/system/files/2024-11/OOO-Metodika_bilance_VOC-20190715.pdf#page=8) erläutert die einzelnen Positionen.

[Ihre Anfrage an NATURCHEM](/de/kontakt/#poptavkovy-formular)
