---
title: TOC and VOC in a paint shop balance
slug: toc-voc-prepocet-bilance-lakovny
excerpt: "How does a result of 40 mg C/m³ enter the solvent balance? A worked example shows how mixing up units changes the estimate of fugitive emissions."
author: NATURCHEM
status: published
publishedAt: '2027-01-25'
topic: Emise
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

When a paint shop closes its annual solvent balance, the figures may suggest that more solvent escaped into the building and outdoors than last year, even though paint consumption and extraction stayed the same. Before looking for a leak in the booth, check the unit copied from the measurement report. Look for the letter **C**.

## Carbon mass and solvent mass in the same report

| Example for one outlet | What to use in the balance |
| --- | --- |
| TOC 40 mg C/m³ | Mass of organically bound carbon per unit volume of gas |
| Flow rate 5 000 m³/h | Same gas conditions and time interval as the concentration |
| Mass flow 200 g C/h | 40 × 5 000 / 1 000, still expressed as carbon |
| Operation 1 000 h per year | Hours from the paint shop records, not the sampling duration |

For one steady operating mode, 200 × 1 000 / 1 000 = **200 kg C per year**. If spraying, ventilation and drying involve different flow rates, use the mass flow and operating hours for each representative mode. Multiplying the average gas flow by the average concentration loses the relationship between the two.

A flame ionisation detector (FID) measures the electric current produced when organic compounds ionise in a flame. The result depends on calibration and the response to each compound. The combined signal cannot tell you how much comes from ethanol and how much from other solvents. Oxygen-containing compounds may also give a different response per unit of carbon from the calibration gas.

## When a chemical formula gives the conversion

Consider a separate exhaust carrying pure ethanol vapour, C₂H₆O. One mole weighs approximately 46.07 g, including 24.02 g of carbon. If the detector response has already been accounted for and the result represents the actual carbon mass in ethanol, 200 kg C corresponds to **200 × 46.07 / 24.02 ≈ 383.6 kg of ethanol**.

This mass ratio is a property of the compound, not an instrument calibration factor. For a mixture, you need to know what actually leaves the outlet. The liquid paint’s safety data sheet can be misleading here. Components evaporate at different rates and some may leave through another outlet.

Under [Section 12(4) of Czech Decree No. 415/2012 Coll.](https://e-sbirka.gov.cz/sb/2012/415) the conversion uses the composition of the measured emissions. **If the composition is unknown, divide TOC by 0.8.** In this example, output O1 is 200 / 0.8 = **250 kg VOC**. If the report already gives the converted VOC mass flow, do not divide it again. For a limit in mg C/m³, compare the result expressed as carbon.

## Where the missing 50 kg appear

Part IV of Annex 5 to the same decree allows calculation of fugitive emissions by difference. Assume that the shop bought and used 1 000 kg of solvents (I1) and reused 200 kg recovered on site (I2). The equipment destroyed 400 kg (O5), 200 kg left in waste (O6) and none was sold (O7). A further 50 kg of recovered solvent was held over for the next period (O8).

**F = I1 − O1 − O5 − O6 − O7 − O8**

![Two equal bars show total emissions. Correcting the outlet value reduces calculated fugitive emissions by 50 kg.](/technicka-knihovna/bilance.svg)

*Blue: O1. Orange: fugitive emissions F. Top: kg C entered as kg VOC. Bottom: correct conversion for unknown composition.*

| Balance | O1 | F | F / (I1 + I2) |
| --- | ---: | ---: | ---: |
| Incorrect entry | 200 kg | 150 kg | 12.50 % |
| Corrected | 250 kg | 100 kg | 8.33 % |

O1 + F is 350 kg in both rows. **Checking total emissions alone would miss the error.** The denominator is the input of 1 200 kg, whereas consumption C = I1 − O8 is 950 kg.

Keep the O1 calculation for each outlet with the original units. If the figures do not reconcile, we can review booth operation and the [emission measurements](/en/sluzby/mereni-emisi/) against your [paint shop records](/en/poradna/lakovna-emise-voc-provozni-rad-mereni-a-povoleni-provozu/). The [Czech Environment Ministry’s guidance on solvent balances](https://mzp.gov.cz/system/files/2024-11/OOO-Metodika_bilance_VOC-20190715.pdf#page=8) explains the individual entries.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
