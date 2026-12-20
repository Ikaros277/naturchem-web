---
title: 'Noise barriers: position, height and effect'
slug: protihlukova-stena-poloha-vyska-utlum
excerpt: "A four-metre barrier can hide a fan from the garden while leaving a direct path to a bedroom. Compare two positions in cross-section."
author: NATURCHEM
status: published
publishedAt: '2027-02-22'
topic: Hluk a vibrace
topics:
  - Technická knihovna
---

*Scope: Czech Republic.*

A supplier quotes Rw = 30 dB for a noise barrier. You need to reduce fan noise at the nearest house by 6 dB. How much margin does that leave?

| Quantity | What it tells you |
| --- | --- |
| Weighted sound reduction index Rw | How well the construction resists sound passing through it. The rating combines results from different frequency bands into a single number. |
| Insertion loss at a particular location | The difference in sound levels without and with the barrier under comparable operating and propagation conditions. It also accounts for sound travelling around the barrier. |

Sound from the fan can reach the house over the top and around either end of the barrier. Once these paths dominate, a better panel rating may make little difference at the window. Start with a section drawing showing the height of every window you need to assess.

## Ground and second floors in the same section

Assume a source height of 1.5 m and a house 40 m away on level ground. The ground-floor window is at 1.5 m and the second-floor window at 7.5 m. We can put a four-metre barrier either 5 m from the fan or halfway to the house.

![In the upper diagram the barrier near the fan blocks the direct path to both windows. In the lower diagram the path to the upper window passes above the barrier.](/technicka-knihovna/stena.svg)

*Orange shows the direct path to the upper window, blue the path to the ground floor. Green marks the two alternative barrier positions. The vertical scale is exaggerated for clarity.*

The line to the upper window rises 6 m over a horizontal distance of 40 m. At 5 m its height is 1.5 + 6 × 5 / 40 = **2.25 m**. The barrier extends 1.75 m above it. At 20 m the line is already **4.5 m** high, clearing the barrier by half a metre.

## How much longer is the path over the barrier?

Both positions block the direct path to the ground floor. To compare them, calculate the path length difference δ. Add the distances from the source to the top edge and from the edge to the window, then subtract the direct distance.

For the nearer position, δ = √(5² + 2.5²) + √(35² + 2.5²) − 40 ≈ **0.679 m**. At the midpoint the two segments are equal: 2 × √(20² + 2.5²) − 40 ≈ **0.311 m**.

| Barrier position | Ground floor: δ | Second floor: δ where screened |
| --- | ---: | ---: |
| 5 m from the source | 0.679 m | 0.317 m |
| 20 m from the source | 0.311 m | Direct path unobstructed |

For the upper window in the second row, you could still add the distances via the edge. That calculation would describe a detour the sound does not have to take.

Diffraction depends on the ratio of path length difference to wavelength. At an assumed sound speed of 340 m/s, the wavelength at 125 Hz is 2.72 m; at 1 000 Hz it is only 0.34 m. A path difference of 0.679 m is a quarter of a wavelength in the first band and almost two wavelengths in the second. A low fan tone may remain clearly audible behind a barrier that attenuates higher frequencies considerably.

## Would a second barrier help?

Keep the first barrier 5 m from the fan and consider the ground floor again. At 20 m from the source, the line from the top edge to the window is still **2.93 m** above ground. A second barrier 2 m high would sit below it. A four-metre barrier would intercept it. For multiple edges, assess the combined path. Adding the two individual attenuation values would misrepresent the result.

Check the entrance gate and the ends of the panels in plan view. A short barrier can leave a direct path to part of the façade around one end. A building opposite may reflect sound towards the house from another direction.

Compare positions using our [preliminary noise propagation model](/en/nastroje/utlum-hluku-vzdalenost/). Before ordering the barrier, ask the equipment manufacturer for sound power levels by frequency band and the operating conditions they describe. In a [noise study](/en/sluzby/hlukove-studie/) we can compare the options at each window, including the contributions from other sources.

For the physics of sound propagation, see the [FHWA Noise Barrier Design Handbook](https://rosap.ntl.bts.gov/view/dot/38373/dot_38373_DS1.pdf#page=46). [ISO 717-1](https://www.iso.org/standard/77435.html) explains how airborne sound insulation is rated using a single number.

[Contact NATURCHEM about your project](/en/kontakt/#poptavkovy-formular)
