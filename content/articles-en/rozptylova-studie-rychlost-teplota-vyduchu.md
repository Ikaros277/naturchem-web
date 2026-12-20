---
title: Flue gas velocity and temperature in models
slug: rozptylova-studie-rychlost-teplota-vyduchu
excerpt: "An outlet diameter increases from 500 to 800 mm. What changes at nearby homes if stack height and pollutant mass emissions stay the same?"
author: NATURCHEM
status: published
publishedAt: '2027-02-05'
topic: Rozptylové studie
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

A ventilation contractor proposes widening the roof outlet to reduce pressure loss. The designer has an air dispersion study for the original outlet. Do its conclusions still apply if the outlet height above ground and the emission rate in grams per second remain unchanged?

We would first look for the **actual volumetric flow rate at the outlet** and a drawing of the terminal. This is where the plume starts: a stream of exhaust air or flue gas carried away by the wind.

## Two outlets at the same flow rate

Consider a circular outlet discharging vertically without obstructions. At the exit temperature and pressure the flow rate is 7 200 m³/h, or 2 m³ of gas per second. Divide the volumetric flow Q by the free cross-sectional area S to find the mean exit velocity v. For a circle, S = πd²/4, where d is the internal diameter.

| Design | Diameter d | Area S | Velocity v |
| --- | ---: | ---: | ---: |
| Original | 0.50 m | 0.196 m² | 10.19 m/s |
| Proposed | 0.80 m | 0.503 m² | 3.98 m/s |

The area increases by a factor of 2.56. The gas leaves at about **39 % of its original speed**. In a simple uniform-flow model with constant density and volume flow, vertical momentum flux falls in the same proportion. Momentum helps the plume rise above the outlet.

This ratio assumes unchanged flow. If the fan operating point shifts, ask the supplier for the new flow rate. For a capped outlet, obtain a section drawing showing whether the gas leaves vertically, sideways or at an angle.

## Plume rise above the stack

![Stack section showing physical height in green and the rise of the plume centreline above the outlet in orange.](/technicka-knihovna/vlecka.svg)

*At the dashed vertical line, physical stack height (green) plus plume rise (orange) gives the effective height above the plane of the stack base. Not to scale.*

Buoyancy also lifts hot flue gas. Other things being equal, warmer gas is less dense than the surrounding air. For heat recovery, check the temperature at the outlet *after the gas passes through the heat exchanger*. Combustion chamber temperature would give a misleading estimate of plume rise.

Flow units matter too. In the first design, replacing the actual 7 200 m³/h with a dry normalised flow of 4 500 m³/h would give only 6.37 m/s. The duct carries warm gas including water vapour. Use the flow at operating conditions shown in the report. See [converting between reference conditions](/en/poradna/vztazne-podminky-a-b-c-vypocet/).

## Comparing the impact at nearby homes

A 61 % drop in velocity does not tell us the percentage change in ground-level concentration. Wind speed and direction, atmospheric stability, terrain and receptor location all matter. On a slope, a window may be almost level with the outlet. Close to a taller building, check whether the model adequately represents the building wake.

Compare both options using identical weather data, emissions and receptor grids. Ask for maps with a common scale and **values at specific façades and window heights**. The highest concentration across the area may shift location. Compare short-term maxima and annual means separately.

For an [air dispersion study](/en/sluzby/rozptylove-studie/), send us both drawings and the operating data for normal and maximum simultaneous loads. If you have an earlier assessment, include its source table. This helps us distinguish a design change from a difference in units.

The [SYMOS’97 manual](https://www.mzp.gov.cz/system/files/2024-11/OOO-Priloha1_Metodicka_priruckaSYMOS97-20190708.pdf#page=30) describes plume rise calculations. The [Czech Hydrometeorological Institute](https://www.chmi.cz/kvalita-ovzdusi/specializovana-pracoviste-kvality-ovzdusi/modelovani-kvality-ovzdusi/model-symos) discusses model selection and applicability.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
