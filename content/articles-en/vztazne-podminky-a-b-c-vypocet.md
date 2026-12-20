---
title: 'Emission reference conditions A, B and C'
slug: vztazne-podminky-a-b-c-vypocet
excerpt: "A reading of 120 mg/m³ at the outlet becomes 209.29 mg/m³ in the report. Which values belong together when checking the mass flow rate?"
author: NATURCHEM
status: published
publishedAt: '2027-01-08'
topic: Emise
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

| Outlet 1, same interval | Operating conditions | Dry gas at normal conditions |
| --- | ---: | ---: |
| Concentration | 120.00 mg/m³ | 209.29 mg/m³ |
| Volumetric flow rate | 5 000.00 m³/h | 2 866.84 m³/h |

Which figures should you send to your environmental manager? **Both sets, with the column headings.** To check compliance, use the concentration at the conditions specified for the source. To calculate the mass emitted per hour in this example, either column works as long as you take the flow rate from the same column.

## What changes in a cubic metre of gas?

Imagine a sealed cylinder with a movable piston. Heat the gas at constant pressure and the piston moves outwards. The same mass of pollutant now occupies more space, so each cubic metre contains fewer milligrams. A change in drying temperature can have the same effect at an outlet. A lower concentration alone tells you little about filter performance.

Converting both readings to the same temperature and pressure makes them comparable. Water vapour also affects volume. Feeding wetter material into a dryer can increase the volume of waste gas simply because more water evaporates.

Annex 8, Part I, point 1 of [Decree No. 415/2012 Coll.](https://e-sbirka.gov.cz/sb/2012/415) defines the letters beside the emission limits:

- **A** – dry gas volume at 0 °C and an absolute pressure of 101.325 kPa.
- **B** – the same temperature and pressure, with water vapour included in the volume.
- **C** – the source’s usual operating conditions.

A and B may also specify a reference content for a component, typically oxygen. Check the notes below the table in the permit. The term “normal m³” alone does not tell you how moisture was treated.

## From operating conditions to dry gas

Take a steady gas stream during normal operation at **150 °C and 100 kPa absolute pressure, with 10 % water vapour by volume**. The calculation conserves pollutant mass. For an ideal gas, pV = nRT. For a fixed amount of gas, volume varies directly with absolute temperature in kelvin and inversely with pressure.

For wet gas, the ratio of the normal volume to the original volume is:

**k(B) = (100 / 101.325) × (273.15 / 423.15) ≈ 0.637075.**

Dry gas accounts for 90 % of the volume: k(A) = k(B) × 0.90 ≈ 0.573367. This is a calculation basis. The gas in the duct is not physically cooled to zero. Use the volume fraction of water vapour in wet gas, not relative humidity from a hygrometer.

Multiply the flow rate by k and divide the concentration by k. Before any oxygen correction, the results are:

![Two bar charts: from C to B to A, flow rate falls as concentration rises.](/technicka-knihovna/stavy.svg)

*Flow rate on the left and concentration on the right. Both charts show C (blue), B (green) and A (orange). Each scale starts at zero.*

| Basis | Flow rate (m³/h) | Concentration (mg/m³) | Mass flow rate (g/h) |
| --- | ---: | ---: | ---: |
| C | 5 000.00 | 120.00 | 600 |
| B | 3 185.37 | 188.36 | 600 |
| A | 2 866.84 | 209.29 | 600 |

Calculate mass flow before rounding. Pairing the last concentration with the first flow rate would give about **1 046 g/h instead of 600 g/h**. You can spot this error without knowing the temperature: changing only the volume basis must leave the product of the matching values unchanged.

## Oxygen as an indicator of dilution

Air ingress adds oxygen to flue gas. The dilution persists after conversion to dry gas at normal conditions. Suppose the permit requires correction from 8.5 % O₂ in dry flue gas to 3 % O₂. Using the formula based on 21, the factor is (21 − 3) / (21 − 8.5) = 1.44. The concentration for comparison is **301.38 mg/m³**. The reference level of three per cent is an example.

For actual mass flow, use the pair of values before oxygen correction. If you have only an oxygen-corrected concentration, ask for the original figures for the same interval. Check your calculation in the [emissions calculator](/en/nastroje/prepocet-o2/).

For [emissions testing](/en/sluzby/mereni-emisi/) we use the permit and operating conditions of the individual source. The [Environment Agency technical guide](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach) explains the physical basis of these conversions and the relationship between flow and concentration.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
