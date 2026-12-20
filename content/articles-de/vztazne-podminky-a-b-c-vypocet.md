---
title: 'Emissionen: Bezugsbedingungen A, B und C'
slug: vztazne-podminky-a-b-c-vypocet
excerpt: "An der Austrittsstelle messen wir 120 mg/m³, im Bericht stehen 209,29 mg/m³. Welche Werte gehören bei der Prüfung des Massenstroms zusammen?"
author: NATURCHEM
status: published
publishedAt: '2027-01-08'
topic: Emise
topics:
  - Technická knihovna
---

*Geltungsbereich: Tschechien.*

| Austrittsstelle 1, gleicher Zeitraum | Betriebszustand | Trockenes Gas im Normzustand |
| --- | ---: | ---: |
| Konzentration | 120,00 mg/m³ | 209,29 mg/m³ |
| Volumenstrom | 5 000,00 m³/h | 2 866,84 m³/h |

Welche Werte geben Sie an den Umweltbeauftragten weiter? **Beide Spalten mit den zugehörigen Überschriften.** Für den Grenzwertvergleich braucht er die Konzentration im vorgeschriebenen Bezugszustand der Quelle. Für den stündlichen Massenstrom kann er in diesem Beispiel jede der beiden Spalten verwenden, sofern er den Volumenstrom derselben Spalte entnimmt.

## Was steckt in einem Kubikmeter Gas?

Stellen Sie sich einen geschlossenen Zylinder mit beweglichem Kolben vor. Wird das Gas bei gleichbleibendem Druck erwärmt, schiebt es den Kolben nach außen. Dieselbe Schadstoffmasse verteilt sich auf ein größeres Volumen. Ein Kubikmeter enthält folglich weniger Milligramm. Ändert sich die Trocknungstemperatur, kann dieser Effekt auch am Abluftauslass auftreten. Die geringere Konzentration allein sagt dann wenig über die Filterwirkung aus.

Die Umrechnung auf dieselbe Temperatur und denselben Druck macht beide Betriebszustände vergleichbar. Auch Wasserdampf verändert das Gasvolumen. Gelangt feuchteres Material in den Trockner, kann das Abgasvolumen allein durch das zusätzlich verdampfte Wasser steigen.

Anlage 8 Teil I Nummer 1 der [Verordnung Nr. 415/2012 Slg.](https://e-sbirka.gov.cz/sb/2012/415) erläutert die Buchstaben bei den Emissionsgrenzwerten:

- **A** – trockenes Gasvolumen bei 0 °C und einem Absolutdruck von 101,325 kPa.
- **B** – gleiche Temperatur und gleicher Druck, jedoch einschließlich des Wasserdampfs.
- **C** – übliche Betriebsbedingungen der Quelle.

Bei A und B kann zusätzlich ein Bezugsgehalt für einen Gasbestandteil vorgeschrieben sein, meist für Sauerstoff. Lesen Sie deshalb die Anmerkungen unter der Tabelle im Bescheid. Die Angabe „Norm-m³“ allein lässt offen, wie die Feuchte berücksichtigt wurde.

## Vom Betriebszustand zum trockenen Gas

Betrachten wir einen konstanten Abgasstrom im üblichen Betrieb bei **150 °C, 100 kPa Absolutdruck und 10 % Wasserdampf nach Volumen**. Die Schadstoffmasse bleibt bei der Umrechnung erhalten. Für ein ideales Gas gilt pV = nRT. Bei gleicher Stoffmenge ist das Volumen proportional zur Temperatur in Kelvin und umgekehrt proportional zum Druck.

Für feuchtes Gas ergibt sich folgendes Verhältnis zwischen Normvolumen und Betriebsvolumen:

**k(B) = (100 / 101,325) × (273,15 / 423,15) ≈ 0,637075.**

Für das trockene Gas verbleiben 90 % des Volumens: k(A) = k(B) × 0,90 ≈ 0,573367. Es handelt sich um eine rechnerische Bezugsgröße. Das Gas im Kanal wird dafür nicht auf null Grad abgekühlt. In die Formel gehört der Volumenanteil des Wasserdampfs im feuchten Gas, nicht die relative Luftfeuchte eines Hygrometers.

Wir multiplizieren den Volumenstrom mit k und teilen die Konzentration durch k. Vor einer etwaigen Sauerstoffkorrektur ergeben sich folgende Werte:

![Zwei Säulendiagramme: Von C über B nach A sinkt der Volumenstrom und steigt die Konzentration.](/technicka-knihovna/stavy.svg)

*Links der Volumenstrom, rechts die Konzentration. Beide Diagramme zeigen C (blau), B (grün) und A (orange). Jede Skala beginnt bei null.*

| Zustand | Volumenstrom (m³/h) | Konzentration (mg/m³) | Massenstrom (g/h) |
| --- | ---: | ---: | ---: |
| C | 5 000,00 | 120,00 | 600 |
| B | 3 185,37 | 188,36 | 600 |
| A | 2 866,84 | 209,29 | 600 |

Wir berechnen den Massenstrom vor dem Runden. Kombiniert man die letzte Konzentration mit dem ersten Volumenstrom, erhält man rund **1 046 g/h statt 600 g/h**. Der Fehler fällt auch ohne Kenntnis der Temperatur auf: Bei einem reinen Wechsel des Volumenbezugs muss das Produkt der zusammengehörigen Werte gleich bleiben.

## Sauerstoff als Hinweis auf Verdünnung

Falschluft führt dem Abgas zusätzlichen Sauerstoff zu. Auch nach der Umrechnung auf das trockene Normvolumen bleibt das Abgas verdünnt. Ist beispielsweise von 8,5 % O₂ im trockenen Abgas auf 3 % O₂ umzurechnen, ergibt sich mit dem Bezugswert 21 der Faktor (21 − 3) / (21 − 8,5) = 1,44. Die Konzentration für den Vergleich beträgt **301,38 mg/m³**. Drei Prozent sind hier nur ein Beispiel.

Für den tatsächlichen Massenstrom verwenden Sie weiterhin das Wertepaar vor der Sauerstoffkorrektur. Liegt nur die auf den Bezugssauerstoffgehalt umgerechnete Konzentration vor, fordern Sie auch die Ausgangsdaten desselben Zeitraums an. Zum Nachrechnen steht Ihnen der [Emissionsrechner](/de/nastroje/prepocet-o2/) zur Verfügung.

Bei der [Emissionsmessung](/de/sluzby/mereni-emisi/) richten wir uns nach dem konkreten Bescheid und den Betriebsbedingungen der Quelle. Der [technische Leitfaden der Environment Agency](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach) erläutert die physikalischen Grundlagen der Umrechnung und den Zusammenhang zwischen Volumenstrom und Konzentration.

[Ihre Anfrage an NATURCHEM](/de/kontakt/#poptavkovy-formular)
