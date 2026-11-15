# Submission form draft (NAS-53)

Texts to paste into the "Project" tab of the team page on spaceappschallenge.org. One section
per form field, in the order of the form. Everything the judges read is in English.

Field list and rules: [design/referencias.md](design/referencias.md), section 3.

**Before pasting, check the three open points at the end.**

## Project Name

CHAKRA

## High-Level Project Summary

CHAKRA ("chakra" is Quechua for a farm plot) helps small farmers in the valleys of Cochabamba,
Bolivia, decide what to plant next. It compares the farmer's current crop rotation with two
alternatives. For each rotation it shows the water shortfall in a dry, a normal and a wet year,
the frost risk and the months of bare soil. The numbers come from a daily FAO-56 soil water
balance fed with 25 years of NASA POWER data for three zones named by the municipality:
La Maica, Distrito 9 and Distrito 13. Each result comes with its reason, its source, what we
do not know, and what a local technician should review. CHAKRA supports the decision; it does
not replace the farmer's judgment.

## Link to Project Demo

**TODO (NAS-26):** public link to the 7 slides or the 30-second video. No login.

## Link to Final Project

https://chakra-wheat.vercel.app/?lang=en#/comparar

## Detailed Project Description

**What it does**

CHAKRA is a web app, also packaged as an Android app, with four screens:

- **My plots.** Each plot is a block in a 3D field. Color, height, pattern, icon and a word say
  whether to act now, keep watch or stay on plan.
- **Compare.** Three rotations side by side, the current one included: water shortfall in a
  dry, normal and wet year, frost risk, and months of bare soil. Each card explains why, shows
  the evidence and its source, the benefits, what we do not know, and what a local technician
  should review.
- **Calendar.** The farming year, July to June, month by month for each rotation, with the
  months of water shortage and possible frost.
- **Trust.** How closely the model's soil moisture follows an independent NASA estimate, week
  by week, with the numbers and the limits.

The three rotations are: maize followed by bare soil (the current practice), maize followed by
broad bean, and potato followed by pea.

**How it works**

1. A script downloads daily NASA POWER data, 2001 to 2026, for the three zones.
2. The data is cleaned: temperature is corrected for altitude (the POWER cell sits at 3,126 m,
   the valley near 2,550 m) and two rainfall values that are not credible are discarded.
3. Reference evapotranspiration is computed with the FAO-56 Penman-Monteith equation. A FAO-56
   daily root zone water balance runs for each crop. The tests reproduce the worked examples of
   FAO-56.
4. Each farming year is labeled dry, normal or wet by rainfall terciles.
5. The three rotations are simulated over 2001 to 2025 and scored on water, soil cover and
   frost.
6. The model's weekly soil moisture is compared with NASA POWER root zone soil wetness
   (`GWETROOT`). Over 156 weeks (July 2022 to June 2025) the two fall in the same tercile in
   8 of every 10 weeks, with a correlation of 0.94.

**Who it is for and what they gain**

Small farmers in the peri-urban valleys of Cochabamba, and the municipal technicians who advise
them. The farmer sees, before planting, how much water each rotation would lack in a bad year
and how many months the soil would stay bare. The app is built for a phone in the sun: large
text, high contrast, and risk shown by color, pattern, icon and word together. It is available
in Spanish and English. A partial Quechua translation is included and marked "pending
validation".

**What makes it different**

It says what it does not know. Every screen states "zone data, not your plot". The Trust
screen explains that the validation is weak: the reference is itself a model estimate from the
same weather service, so it shows that the model rises and falls at the right times, not that
the absolute level is right. Every crop value and rotation rule carries its source or is
marked as an assumption of the team.

**Known limits**

- The three zones fall in the same NASA POWER cell, about 50 km wide.
- No agronomist has reviewed the numbers. Crop parameters come from FAO-56 general tables.
- Rain only: irrigation and runoff are not modeled. Soil is assumed to be loam.
- The plots on the home screen are demonstration plots. The weather behind them is real.
- No income or market data.

**Tools**

Python 3 (standard library only) for the engine, with `pytest`. TypeScript, React, Vite and
Tailwind CSS for the web app. Expo and React Native WebView for the Android app. Vercel for
hosting. GitHub and Linear for the team's work.

## Use of Super Intelligence (SI)

Same text as the "Use of AI" section of the README (PR 36). If that section changes in review,
copy the final version here.

- **Code.** Most of the code of the web app, the engine and the Android shell was written with
  AI coding assistants (Claude, by Anthropic), working from tasks the team defined. The team
  reviewed each change, and each change had to pass the automated tests and a build before it
  was merged.
- **Text.** The interface text in Spanish and English and the project documentation were
  drafted with AI assistance and edited by the team. The Quechua strings are AI-assisted and
  not yet validated by a speaker; the app marks them as such.
- **Brand symbol.** The "rotation ring" was designed with AI assistance as SVG code: three arcs
  and a dot. It is not an AI-generated image. The app contains no AI-generated images, video or
  audio.
- **Not AI.** The idea, the choice of challenge, the scope, the design decisions and the
  decision of what to show and what to declare as unknown are the team's. No NASA, FAO or other
  data was generated or altered by AI: every value comes from its cited source or is marked as
  an assumption of the team.

## NASA Data

- **NASA POWER, Daily API, Agroclimatology community.** https://power.larc.nasa.gov/
  Parameters: `T2M_MAX`, `T2M_MIN`, `T2M`, `RH2M`, `WS2M`, `ALLSKY_SFC_SW_DWN`, `PRECTOTCORR`.
  Daily, 2001 to 2026, for three points. Used for reference evapotranspiration, the daily soil
  water balance, the dry/normal/wet year classification and frost days.
- **NASA POWER `GWETROOT`** (root zone soil wetness). Same service. Used as the reference the
  model is checked against on the Trust screen.

SMAP is not listed: see open point 1.

## Space Agency Partner Data and Other References

No data from other space agencies.

Other references:

- Allen, Pereira, Raes and Smith (1998). *Crop evapotranspiration*. FAO Irrigation and Drainage
  Paper 56. Equations, crop coefficients (tables 11 and 12), rooting depths (table 22), soil
  water (table 19). https://www.fao.org/4/x0490e/x0490e00.htm
- FAO Crop Calendar, Bolivia, "Interandinos valleys". Planting windows for maize and potato.
  https://cropcalendar.apps.fao.org/#/home?id=BO
- FAO, *Calendario de cultivos – América Latina y el Caribe*, Bolivia chapter, page 47.
  Planting month for pea.
  https://openknowledge.fao.org/server/api/core/bitstreams/72829f8f-ea6e-41d0-b3b7-33647c7ef1ea/content
- FAO (2016). *Soils and pulses: symbiosis for life*. https://www.fao.org/3/i6437e/i6437e.pdf
- FAO (2002). *Irrigation Manual, Module 3: Agronomic aspects of irrigated crop production*.
  https://openknowledge.fao.org/server/api/core/bitstreams/614dd18f-5d69-42cc-9e02-2894497c7ca2/content
- International Potato Center (CIP). *Integrated control of bacterial wilt of potato*.
  https://cipotato.org/wp-content/uploads/2014/10/guiaing.pdf
- FAO (2005). *The importance of soil organic matter*, chapter 5.
  https://www.fao.org/4/a0100e/a0100e08.htm
- FAO. *Land husbandry*, "Effects of plant cover". https://www.fao.org/4/t1765e/t1765e0h.htm
- FAO (2005). *Frost protection: fundamentals, practice and economics*, volume 1, chapter 4.
  https://www.fao.org/4/y7223e/y7223e0a.htm
- Software: React, Vite, TypeScript, Tailwind CSS, Expo, React Native WebView (open source).
- Typeface: Atkinson Hyperlegible Next, loaded from Google Fonts.

## Open points before pasting

1. **SMAP.** The request to AppEEARS (`SPL3SMP_E` v006) had not returned data when this was
   written. If the series arrives and the Trust screen switches to it, add SMAP to "NASA Data"
   and change step 6 of "How it works" and the numbers. If not, leave it out: a dataset is
   named only if it was used.
2. **Demo link.** Comes from NAS-26.
3. **References list.** SoilGrids, Open-Meteo and GPM IMERG appear in the issue but are not used
   by the code in `main`, so they are not listed. The CTO confirms that the software and
   typeface lines cover everything the app ships.
