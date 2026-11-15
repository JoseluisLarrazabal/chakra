# Submission form draft (NAS-53)

Texts to paste into the "Project" tab of the team page on spaceappschallenge.org. One section
per form field, in the order of the form. Everything the judges read is in English.

Field list and rules: [design/referencias.md](design/referencias.md), section 3.

**Before pasting, check the open points at the end.**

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
- **Trust.** How closely the model's soil moisture follows the SMAP satellite, week by week,
  with the numbers and the limits.

The three rotations are: maize followed by bare soil (the current practice), maize followed by
broad bean, and potato followed by pea.

**How it works**

1. A script downloads daily NASA POWER data, 2001 to 2026, for the three zones.
2. The data is cleaned: temperature is corrected for altitude (the POWER cell sits at 3,126 m,
   the zones between 2,554 and 2,884 m) and two rainfall values that are not credible are discarded.
3. Reference evapotranspiration is computed with the FAO-56 Penman-Monteith equation. A FAO-56
   daily root zone water balance runs for each crop. The tests reproduce the worked examples of
   FAO-56.
4. Each farming year is labeled dry, normal or wet by rainfall terciles.
5. The three rotations are simulated over 2001 to 2025 and scored on water, soil cover and
   frost.
6. The model's weekly soil moisture is compared with SMAP satellite soil moisture. Over 150
   weeks (July 2022 to June 2025) the two fall in the same tercile (drier than usual, normal,
   wetter than usual) in about 7 of every 10 weeks: 108 of 150 in La Maica and Distrito 9, 104
   of 150 in Distrito 13. Correlation is 0.68 to 0.69.

**Who it is for and what they gain**

Small farmers in the peri-urban valleys of Cochabamba, and the municipal technicians who advise
them. The farmer sees, before planting, how much water each rotation would lack in a bad year
and how many months the soil would stay bare. The app is built for a phone in the sun: large
text, high contrast, and risk shown by color, pattern, icon and word together. It is available
in Spanish and English. A partial Quechua translation is included and marked "pending
validation".

**What makes it different**

It says what it does not know. Every screen states "zone data, not your plot". The Trust
screen explains the limits of the validation: the satellite senses the top 5 cm of soil while
the model computes water in the root zone, and the satellite line is adjusted to the model's
scale. So it shows that the model rises and falls at the right times, not that the absolute
level is right. Every crop value and rotation rule carries its source or is
marked as an assumption of the team.

**Known limits**

- The three zones fall in the same NASA POWER cell, about 50 km wide.
- No agronomist has reviewed the numbers. Crop parameters come from FAO-56 general tables.
- Rain only: irrigation and runoff are not modeled. Soil is assumed to be loam.
- The plots on the home screen are demonstration plots. The weather behind them is real.
- The satellite check covers a pixel about 9 km wide, not a plot, and does not filter by the
  SMAP quality flag.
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
- **In the app.** The app includes an experimental assistant that answers questions from the app's own data. It calls an open-weight language model (`openai/gpt-oss-120b`) hosted by Groq, through a server function. Its answers are AI-generated, can be wrong, and are labeled as such in the interface. Everything else the app shows is computed by the engine, not by AI.
- **Pitch.** The demo slides in `pitch/` show a pixel-art jaguar, Chakarero, that is an AI-generated image. It appears only in the slides: the app draws its own mascot in code and still contains no AI-generated images, video or audio.
- **Not AI.** The idea, the choice of challenge, the scope, the design decisions and the
  decision of what to show and what to declare as unknown are the team's. No NASA, FAO or other
  data was generated or altered by AI: every value comes from its cited source or is marked as
  an assumption of the team.

## NASA Data

- **NASA POWER, Daily API, Agroclimatology community.** https://power.larc.nasa.gov/
  Parameters: `T2M_MAX`, `T2M_MIN`, `T2M`, `RH2M`, `WS2M`, `ALLSKY_SFC_SW_DWN`, `PRECTOTCORR`.
  Daily, 2001 to 2026, for three points. Used for reference evapotranspiration, the daily soil
  water balance, the dry/normal/wet year classification and frost days.
- **SMAP Enhanced L3 Radiometer Global and Polar Grid Daily 9 km EASE-Grid Soil Moisture,
  version 6 (`SPL3SMP_E`).** https://nsidc.org/data/spl3smp_e/versions/6 Extracted for three
  points with AppEEARS (https://appeears.earthdatacloud.nasa.gov/), July 2022 to June 2025.
  Used as the measurement the model is checked against on the Trust screen.
- **NASA SRTM 30 m** (elevation), read through the Open Topo Data API
  (https://www.opentopodata.org/). Used for the altitude of each zone.

## Space Agency Partner Data and Other References

No data from other space agencies.

Other references:

- OpenStreetMap contributors. Coordinates of the three zones (nodes listed in
  `engine/zonas.json`). https://www.openstreetmap.org/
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

1. **SMAP.** Resolved: the series arrived with PR 38 and the Trust screen uses it. The numbers
   in step 6 are the ones the CTO computed on `main` (comment on PR 37). The two SMAP links in
   "NASA Data" answer 200; their content was not read.
2. **Demo link.** Comes from NAS-26.
3. **References list.** SoilGrids, Open-Meteo and GPM IMERG appear in the issue but are not used
   by the code in `main`, so they are not listed. The CTO confirms that the software and
   typeface lines cover everything the app ships.
