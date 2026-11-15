# CHAKRA

**Chakra, Quechua for a farm plot.** A decision-support tool that helps small farmers in the valleys of Cochabamba, Bolivia, compare their current crop rotation with two alternatives, using a daily water balance fed with NASA data.

Built for the NASA Space Apps Challenge 2026, Cochabamba local event. Challenge: *Field Shift: Adapting Farms with NASA Data*.

- **Live app (opens in English, no login):** https://chakra-wheat.vercel.app/?lang=en#/comparar
- **Android APK:** https://expo.dev/artifacts/eas/UgXpFLKcQ_zZTgt4bzruv26nFTwYooFJwAHHrCGzgiY.apk

CHAKRA supports the farmer's decision. It does not replace the farmer's judgment or a local agricultural technician, and every screen says so.

## What it does

| Screen | What the farmer sees |
|---|---|
| My plots | Each plot as a block in a 3D field. Color, height, pattern, icon and a word say whether to act now, keep watch or stay on plan. |
| Compare | Three rotations side by side, the current one included: water shortfall in a dry, normal and wet year, frost risk, and months of bare soil. Each card explains why, shows the evidence and its source, the benefits, what we do not know, and what a local technician should review. |
| Calendar | The farming year, July to June, month by month for each rotation, with the months of water shortage and possible frost. |
| Trust | How closely the model's soil moisture follows an independent NASA estimate, week by week, with the numbers and the limits. |

The app covers three zones named by the municipality of Cochabamba for this challenge: La Maica, Distrito 9 and Distrito 13. It is available in Spanish and English. A partial Quechua translation is included and is marked "pending validation": no Quechua speaker has reviewed it yet.

## NASA data

| Data | Used for |
|---|---|
| **NASA POWER**, daily, 2001 to 2026 (temperature, humidity, wind, solar radiation, precipitation) | Reference evapotranspiration, the daily soil water balance, dry/normal/wet year classification, and frost days. |
| **NASA POWER `GWETROOT`** (root zone soil wetness) | The reference the model is checked against on the Trust screen. |

SMAP satellite soil moisture is not used yet. See "Known limits".

Other sources, not from NASA: FAO Irrigation and Drainage Paper 56 (equations, crop coefficients, rooting depths), the FAO Crop Calendar for Bolivia (planting windows), and FAO guides for the rotation rules. Each value in `engine/cultivos.json` and each rule in `docs/reglas-rotacion.md` carries its source.

## How it works

1. `engine/descargar_power.py` downloads daily NASA POWER data for the three zones.
2. `engine/datos.py` cleans it: it corrects temperature for altitude (the POWER cell sits at 3,126 m, the valley near 2,550 m) and discards two rainfall values that are not credible.
3. `engine/et0.py` computes reference evapotranspiration with the FAO-56 Penman-Monteith equation. `engine/balance.py` runs the FAO-56 daily root zone water balance for each crop. The tests reproduce the worked examples of FAO-56.
4. `engine/anios.py` labels each farming year as dry, normal or wet by rainfall terciles.
5. `engine/comparador.py` simulates the three rotations over 2001 to 2025 and scores them.
6. `engine/chakras.py` computes today's status for each plot with 2026 data.
7. `engine/validacion.py` compares the model's weekly soil moisture with the reference.
8. The engine writes JSON files into `web/src/data/`. The web app only reads them. The engine sends codes and numbers; all text lives in the app's dictionaries.

## Run it

Web app (Node 20 or newer):

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

Engine (Python 3, standard library only; `pytest` for the tests):

```bash
cd engine
python descargar_power.py   # downloads NASA POWER, no account needed
python comparador.py        # writes the comparison JSON
python chakras.py           # writes today's status per plot
python validacion.py        # writes the validation JSON
python -m pytest -q
```

Android shell (Expo, shows the web app in a WebView): see `app/README.md`.

## Known limits

- **Zone data, not plot data.** The three zones fall in the same NASA POWER cell, about 50 km wide. The app says "zone data, not your plot" on every screen.
- **No agronomist has reviewed the numbers.** Crop parameters come from FAO-56 general tables, not from local trials.
- **The validation is weak, and the app says so.** The model is compared with `GWETROOT`, which is itself a model estimate built from the same weather service. Over 156 weeks (July 2022 to June 2025) the two agree in 8 of every 10 weeks by tercile, with a correlation of 0.94. This shows that the model rises and falls at the right times. It does not show that the absolute level is right.
- **SMAP is not in the app yet.** The script that requests SMAP soil moisture (`SPL3SMP_E` v006) for the three zones through AppEEARS is in the repo (`engine/descargar_smap.py`), and the request was submitted. The series had not arrived when this was written. If it arrives, `engine/validacion.py` switches to it without code changes.
- **Rain only.** The model does not know whether the farmer irrigated. Runoff is not modeled.
- **Soil is assumed, not measured:** loam, from FAO-56 table 19.
- **Frost is a cautious estimate.** It uses the uncorrected temperature of the cell and does not tell the three zones apart.
- **Planting dates.** Maize, potato and pea planting months come from FAO crop calendars for Bolivia. The pea source describes valleys up to 2,000 m; our zones are near 2,550 m. The broad bean date (20 May) is an assumption of the team, with no source. The day of the month is the team's choice in every case.
- **The plots on the home screen are demonstration plots.** The weather behind them is real.
- **The Android app needs a connection.** It loads the public web app.
- No income or market data: rotations are ranked on water, soil cover and frost only.

## Use of AI

We declare our use of AI tools as the event rules ask.

- **Code.** Most of the code in `web/`, `engine/` and `app/` was written with AI coding assistants (Claude, by Anthropic), working from tasks the team defined. The team reviewed each change, and each change had to pass the automated tests and a build before it was merged.
- **Text.** The interface text in Spanish and English and the project documentation were drafted with AI assistance and edited by the team. The Quechua strings are AI-assisted and not yet validated by a speaker; the app marks them as such.
- **Brand symbol.** The "rotation ring" was designed with AI assistance as SVG code: three arcs and a dot, with the geometry written out in `docs/design/BRAND.md`. It is not an AI-generated image. The app contains no AI-generated images, video or audio.
- **Not AI.** The idea, the choice of challenge, the scope, the design decisions and the decision of what to show and what to declare as unknown are the team's. No NASA, FAO or other data was generated or altered by AI: every value comes from its cited source or is marked as an assumption of the team.

## Repository

| Folder | Content |
|---|---|
| `web/` | The app: Vite, React, TypeScript, Tailwind CSS 4 |
| `engine/` | Python engine: NASA data, FAO-56 water balance, comparison, validation |
| `app/` | Expo shell for Android |
| `docs/` | Design system, plan, working notes (in Spanish) |

Working notes and research from before the hackathon are in Spanish. The folders `01-…` to `14-…` hold our reading notes on the fourteen challenges, written before choosing one.

## Team

Jaguar Code: Pedro Rolon Fenalti and Jose Luis Larrazabal.
