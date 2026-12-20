---
title: Isokinetic dust sampling in ducts
slug: izokineticky-odber-prachu-ve-vyduchu
excerpt: "How sampling velocity affects the dust collected on the filter and why gas velocity can vary across a duct at a constant fan setting."
author: NATURCHEM
status: published
publishedAt: '2027-04-14'
topic: Emise
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

Two samples taken downstream of a filter draw the same volume of gas through the nozzle. Yet one sampling filter collects more dust. To explain the difference, we need a piece of information missing from the ratio of dust mass to sample volume: **the gas velocity in the duct at the sampling point**.

Gas changes direction readily as it approaches a nozzle. Coarser particles have greater inertia and continue along their original path for a short distance when the gas turns. During dust sampling we therefore aim to match both the direction and speed of the local gas stream at the nozzle inlet. This is called isokinetic sampling.

## Three samples from the same gas stream

![Gas approaches three nozzles from the left. Streamlines diverge at low intake velocity, run straight at matching velocity and converge at high intake velocity.](/technicka-knihovna/odber.svg)

*Gas flows from left to right. Blue lines enclose the gas entering the nozzle. Orange dots represent coarse particles. From left: intake velocity too low, matched and too high.*

**Low intake velocity.** Some gas approaching the nozzle flows around it. Coarse particles may continue into the opening, so the sample can contain too many of them per unit volume and the measured concentration can be too high.

**Matching velocities.** With the nozzle correctly aligned, the stream at the inlet neither widens nor narrows appreciably. This reduces sampling bias due to particle inertia.

**High intake velocity.** Gas also enters from the sides. Coarse particles in that gas may fail to turn towards the opening and escape collection. Very fine particles follow the streamlines more closely and tend to be less affected.

A mismatch in velocity alone cannot tell us what percentage correction to apply. The particle size distribution, density and shape also matter.

## Flow through a 6 mm nozzle

At our example sampling point, gas velocity is 12 m/s. The internal diameter is 0.006 m, giving an inlet area of π × 0.006² / 4 ≈ 0.00002827 m². Multiplying by the velocity and converting units gives the volumetric flow at the nozzle:

**12 × (π × 0.006² / 4) × 60 000 ≈ 20.36 l/min.**

The factor 60 000 converts cubic metres per second to litres per minute. At the next point the velocity drops to 8 m/s, so the same nozzle requires only **13.57 l/min**.

Both values refer to gas in the duct. The gas meter downstream of the cooler will register a different volume, particularly if water has been removed. To compare the readings, we need temperature, absolute pressure and moisture at both locations. See [Converting to reference conditions](/en/poradna/vztazne-podminky-a-b-c-vypocet/).

## How velocity varies across a duct

Consider a cross-section of 1 m² divided into three unequal areas. Each velocity is the mean component perpendicular to the cross-section within that area.

| Region | Area | Velocity | Flow |
| --- | ---: | ---: | ---: |
| Inside wall after a bend | 0.20 m² | 6 m/s | 1.20 m³/s |
| Centre | 0.50 m² | 12 m/s | 6.00 m³/s |
| Outside wall | 0.30 m² | 14 m/s | 4.20 m³/s |

The flows add up to 11.40 m³/s, giving an area-weighted mean velocity of 11.40 m/s. A central reading alone gives 12 m/s; the arithmetic mean of the three velocities is 10.67 m/s. Dust can also be unevenly distributed. The three regions illustrate the calculation. The sampling method determines the actual number and position of points.

## Before ordering a new filtration system

Ask the designer to show the last bend, damper, fan, changes in cross-section and sampling ports on the drawing. Can the probe reach every point? Is there room to withdraw it? What happens when one branch shuts down? Adjusting the sampling pump cannot correct swirl or local reverse flow in the duct.

When planning [emission measurements](/en/sluzby/mereni-emisi/), we can review the [location of the sampling plane](/en/poradna/merici-misto-na-vyduchu-proc-je-dulezite-uz-ve-fazi-projektu/) with you before the ductwork is fabricated. The [Environment Agency's technical guidance](https://www.gov.uk/guidance/monitoring-stack-emissions-technical-guidance-for-selecting-a-monitoring-approach) explains the physics and the effect of particle size.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
