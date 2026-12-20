---
title: 'Solvents: shift averages and peaks'
slug: rozpoustedla-expozice-prumer-smena-spicky
excerpt: "Cleaning a spray gun raises exposure for fifteen minutes. What can a full-shift personal sample tell you, and when is a shorter sample needed?"
author: NATURCHEM
status: published
publishedAt: '2027-03-22'
topic: Pracovní prostředí
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

At the end of the shift, a painter disconnects the spray gun, flushes it and pours the remaining cleaner into a container. The painter’s face may be much closer to the open container than to the workpiece during spraying. If extraction is already off, exposure conditions can change within minutes.

When reading a report, ask: **Was sampling still in progress during cleaning? Is there a separate result for that task?** A full-shift sample can include cleaning without revealing the concentration during the final quarter of an hour.

## An eight-hour shift

![Step chart from 6 to 14 showing mixing, spraying, support tasks and a narrow high peak during cleaning.](/technicka-knihovna/smena.svg)

*Width represents time and height the mean concentration of a hypothetical substance. Blue marks full-shift personal sampling and orange a separate cleaning measurement.*

| Time | Task | Minutes | Mean (mg/m³) |
| --- | --- | ---: | ---: |
| 6.00–6.30 | Mixing | 30 | 80 |
| 6.30–13.00 | Application | 390 | 30 |
| 13.00–13.45 | Support tasks | 45 | 10 |
| 13.45–14.00 | Gun cleaning | 15 | 240 |

In this simplified example, each of four periods has its own result. Multiply each concentration by the corresponding duration, add the products and divide by the total time:

**(30 × 80 + 390 × 30 + 45 × 10 + 15 × 240) / 480 = 37.81 mg/m³**, rounded.

A simple mean would give 90 mg/m³, assigning the same weight to a quarter of an hour of cleaning as to six and a half hours of spraying. Each task’s contribution is proportional to the area under the curve.

Suppose a follow-up test with an enclosed washer gives a mean during cleaning of 40 instead of 240 mg/m³. With all other periods unchanged, the shift average falls by (240 − 40) × 15 / 480 = 6.25 mg/m³ to **31.56 mg/m³**. Comparing shift averages understates the change during cleaning. Actual performance requires measurement.

## Choosing the right limit

For Czech workplaces, see [Section 9 and Annex 2 of Government Regulation No. 361/2007 Coll.](https://e-sbirka.gov.cz/sb/2007/361). The permissible exposure limit (PEL) applies to the time-weighted average across a shift. For the maximum permissible concentration (NPK-P), use a time-weighted average over no more than 15 minutes unless Annex 2, Part A provides otherwise.

Under Section 9 an eight-hour shift may contain at most four such fifteen-minute periods above the PEL but not exceeding the NPK-P, at least an hour apart. The shift average must also meet the PEL. Assess extended shifts separately. Identify the components of mixtures and consider combined effects. Without the substance identity, the example cannot establish compliance.

A safety data sheet may also give a **DNEL**, a derived no-effect level used in risk assessment under [REACH, Annex I](https://eur-lex.europa.eu/eli/reg/2006/1907/oj/ces). Check the population, exposure route and duration. A long-term worker inhalation value does not cover brief hand contact with cleaner or replace the Czech NPK-P.

## Low readings near the line

A sensor near the door may be in the incoming air stream. Personal breathing-zone sampling follows the worker when leaning over a container. A fast detector can locate a release in time but may respond to several solvents. Its instantaneous peak is not a substance-specific laboratory result averaged over fifteen minutes.

If symptoms recur during cleaning, record when cleaning starts, the container opens and extraction stops. Review containment and local capture with the process engineer. We can plan [workplace measurements](/en/sluzby/pracovni-prostredi/) to include short tasks. Before-and-after comparisons need comparable tasks, ventilation records and results with measurement uncertainty.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
