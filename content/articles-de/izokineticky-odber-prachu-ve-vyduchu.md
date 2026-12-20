---
title: Isokinetische Staubprobenahme im Kanal
slug: izokineticky-odber-prachu-ve-vyduchu
excerpt: "Wie die Absauggeschwindigkeit die Staubmenge auf dem Filter beeinflusst und weshalb die Strömung im Kanal trotz gleicher Lüfterleistung variiert."
author: NATURCHEM
status: published
publishedAt: '2027-04-14'
topic: Emise
topics:
  - Technická knihovna
---

*Geltungsbereich: Tschechien.*

Bei zwei Probenahmen hinter einer Filteranlage strömt das gleiche Gasvolumen durch die Sonde. Trotzdem bleibt auf einem der Probenfilter mehr Staub zurück. Um den Unterschied zu erklären, brauchen wir eine Angabe, die im Verhältnis von Staubmasse zu Probenvolumen fehlt: **die Gasgeschwindigkeit im Kanal am jeweiligen Messpunkt**.

Vor der Eintrittsöffnung kann das Gas seine Richtung leicht ändern. Gröbere Partikel bewegen sich aufgrund ihrer höheren Trägheit noch ein Stück in der ursprünglichen Richtung weiter. Bei der Staubprobenahme stimmen wir daher Richtung und Geschwindigkeit der Strömung am Sondeneintritt auf die örtliche Kanalströmung ab. Das Verfahren heißt isokinetische Probenahme.

## Drei Proben aus demselben Gasstrom

![Drei von links angeströmte Düsen. Bei langsamer Absaugung laufen die Stromlinien auseinander, bei gleicher Geschwindigkeit geradeaus und bei schneller Absaugung zusammen.](/technicka-knihovna/odber.svg)

*Das Gas strömt von links nach rechts. Die blauen Linien begrenzen den angesaugten Gasstrom, die orangefarbenen Punkte stellen gröbere Partikel dar. Von links: zu langsame, angepasste und zu schnelle Absaugung.*

**Zu langsame Absaugung.** Ein Teil des Gases strömt an der Öffnung vorbei. Gröbere Partikel können trotzdem hineingelangen. Ihr Anteil je Probenvolumen und damit die gemessene Konzentration können zu hoch ausfallen.

**Gleiche Geschwindigkeit.** Bei richtig ausgerichteter Düse weitet oder verengt sich die Strömung am Eintritt kaum. Dadurch verringert sich der Einfluss der Partikelträgheit auf die Zusammensetzung der Probe.

**Zu schnelle Absaugung.** Auch von der Seite strömt Gas in die Öffnung. Gröbere Partikel folgen der Umlenkung möglicherweise nicht und fehlen dann in der Probe. Sehr feine Partikel folgen den Stromlinien besser und sind meist weniger betroffen.

Aus der Geschwindigkeitsabweichung allein lässt sich kein allgemeiner prozentualer Korrekturwert ableiten. Auch Größenverteilung, Dichte und Form der Partikel spielen eine Rolle.

## Volumenstrom bei einem Düsendurchmesser von 6 mm

Am betrachteten Messpunkt beträgt die Geschwindigkeit 12 m/s. Aus dem Innendurchmesser von 0,006 m ergibt sich eine Fläche von π × 0,006² / 4 ≈ 0,00002827 m². Multiplikation mit der Geschwindigkeit und Umrechnung der Einheiten liefern den Volumenstrom am Eintritt:

**12 × (π × 0,006² / 4) × 60 000 ≈ 20,36 l/min.**

Der Faktor 60 000 rechnet Kubikmeter pro Sekunde in Liter pro Minute um. Sinkt die Geschwindigkeit am nächsten Punkt auf 8 m/s, beträgt der erforderliche Volumenstrom bei gleicher Düse nur noch **13,57 l/min**.

Beide Werte gelten für das Gas im Kanal. Am Gaszähler hinter dem Kühler ergibt sich ein anderes Volumen, besonders nach Wasserabscheidung. Für den Vergleich brauchen wir Temperatur, Absolutdruck und Feuchte an beiden Stellen. Siehe [Umrechnung auf Bezugsbedingungen](/de/poradna/vztazne-podminky-a-b-c-vypocet/).

## Geschwindigkeitsverteilung im Kanal

Wir teilen einen Querschnitt von 1 m² beispielhaft in drei unterschiedlich große Bereiche. Die Geschwindigkeiten sind Mittelwerte der jeweiligen Komponente senkrecht zur Querschnittsfläche.

| Bereich | Fläche | Geschwindigkeit | Volumenstrom |
| --- | ---: | ---: | ---: |
| Innenwand hinter dem Bogen | 0,20 m² | 6 m/s | 1,20 m³/s |
| Mitte | 0,50 m² | 12 m/s | 6,00 m³/s |
| Außenwand | 0,30 m² | 14 m/s | 4,20 m³/s |

Die Teilströme ergeben 11,40 m³/s, das flächengewichtete Mittel beträgt 11,40 m/s. In der Mitte allein wären es 12 m/s, beim einfachen Mittel der drei Werte 10,67 m/s. Auch Staub kann ungleichmäßig verteilt sein. Die drei Bereiche veranschaulichen den Rechenweg. Anzahl und Lage der tatsächlichen Messpunkte richten sich nach dem Messverfahren.

## Vor der Bestellung einer Filteranlage

Lassen Sie den letzten Bogen, die Klappe, den Ventilator, Querschnittsänderungen und Messöffnungen in die Zeichnung eintragen. Erreicht die Sonde alle Messpunkte? Bleibt Platz zum Herausziehen? Wie verändert sich die Strömung, wenn ein Strang abgeschaltet wird? Drall oder örtliche Rückströmungen lassen sich über die Leistung der Probenahmepumpe nicht beseitigen.

Bei der Vorbereitung einer [Emissionsmessung](/de/sluzby/mereni-emisi/) prüfen wir mit Ihnen die [Lage des Messquerschnitts](/de/poradna/merici-misto-na-vyduchu-proc-je-dulezite-uz-ve-fazi-projektu/) noch vor der Fertigung des Kanals. Der [technische Leitfaden der Environment Agency](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach) erläutert die physikalischen Grundlagen und den Einfluss der Partikelgröße.

[Ihre Anfrage an NATURCHEM](/de/kontakt/#poptavkovy-formular)
